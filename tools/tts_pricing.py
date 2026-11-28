"""Build Pricing audio, timing JSON and SRT. Requires FFmpeg/ffprobe for TTS.

Run from the checkout with:
    python tools/tts_pricing.py --env-file /path/to/private/.env
    python tools/tts_pricing.py long --scene 2
Without a key, generate estimated cues for scenes without valid generated audio.
"""
import argparse
import hashlib
import json
import os
import subprocess
import tempfile
from pathlib import Path

from tts_models import MODEL, SETTINGS, VOICE, stamp, synthesize

ROOT = Path(__file__).resolve().parents[1]
NARRATION_LUFS = -25.5


def load(path, default=None):
    return json.loads(path.read_text(encoding="utf-8")) if path.exists() else default


def save(path, data):
    path.write_text(json.dumps(data, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")


def key_from_file(path):
    if path is None:
        return os.environ.get("ELEVENLABS_API_KEY")
    for line in path.read_text(encoding="utf-8-sig").splitlines():
        name, _, value = line.partition("=")
        if name.strip() == "ELEVENLABS_API_KEY" and value.strip():
            return value.strip().strip("\"'")
    raise ValueError("ELEVENLABS_API_KEY is missing from the specified env file")


def slots(scene):
    parts = scene["parts"]
    for i, part in enumerate(parts):
        end = parts[i + 1]["start"] if i + 1 < len(parts) else scene["seconds"]
        yield part["text"], part["start"], end - part["start"]


def estimate(scene, short):
    words = []
    for text, start, length in slots(scene):
        tokens = text.split()
        step = min(length - .16, len(tokens) / (3.1 if short else 2.9)) / len(tokens)
        words.extend([token, start + i * step, start + (i + 1) * step]
                     for i, token in enumerate(tokens))
    return words


def narrate(scene, key, destination):
    destination.parent.mkdir(parents=True, exist_ok=True)
    words = []
    with tempfile.TemporaryDirectory(dir=destination.parent) as directory:
        temporary = Path(directory)
        sources = []
        filters = []
        for i, (text, start, length) in enumerate(slots(scene)):
            source = temporary / f"part-{i}.mp3"
            aligned, seconds = synthesize(text, key, source, [])
            if not aligned or seconds <= 0:
                raise ValueError("ElevenLabs returned empty narration or alignment")
            tempo = max(1, seconds / (length - .10))
            words.extend([token, start + min(a / tempo, length), start + min(b / tempo, length)]
                         for token, a, b in aligned)
            sources.extend(("-i", str(source)))
            filters.append(f"[{i}:a]aresample=48000,atempo={tempo:.8f},"
                           f"apad=whole_dur={length},atrim=duration={length},"
                           f"asetpts=PTS-STARTPTS[part{i}]")
        segments = "".join(f"[part{i}]" for i in range(len(filters)))
        filters.append(f"{segments}concat=n={len(filters)}:v=0:a=1,"
                       f"loudnorm=I={NARRATION_LUFS}:TP=-2:LRA=11[out]")
        mixed = temporary / "narration.mp3"
        subprocess.run(["ffmpeg", "-v", "error", "-y", *sources,
                        "-filter_complex", ";".join(filters), "-map", "[out]",
                        "-ar", "48000", "-ac", "1", "-b:a", "128k", str(mixed)], check=True)
        mixed.replace(destination)
    return words


def caption_groups(words):
    group = []
    for word in words:
        if group and (len(group) == 6 or word[1] - group[-1][2] > .65):
            yield group
            group = []
        group.append(word)
    if group:
        yield group


def build(short, selected, key):
    folder = ROOT / ("src/shorts/pricing" if short else "src/pricing")
    fps = 60 if short else 30
    audio = "short_pricing" if short else "pricing"
    script = load(folder / "script.json")
    if selected is not None and not 1 <= selected <= len(script):
        raise ValueError(f"Scene must be between 1 and {len(script)}")
    old_durations = load(folder / "durations.json", [])
    old_words = load(folder / "words.json", [])
    durations, timings, captions = [], [], []
    offset = 0
    for index, scene in enumerate(script):
        number = index + 1
        seconds = scene["seconds"]
        file = f"audio/{audio}/s{number}.mp3"
        destination = ROOT / "public" / file
        digest = hashlib.sha256(json.dumps(
            [scene, MODEL, VOICE, SETTINGS, NARRATION_LUFS], ensure_ascii=False
        ).encode()).hexdigest()
        current = index < min(len(old_durations), len(old_words)) and (
            old_durations[index].get("hash") == digest
            and old_durations[index]["file"] == file and destination.is_file()
        )
        if key and (selected == number or (selected is None and not current)):
            words = narrate(scene, key, destination)
        elif current:
            words = old_words[index]
        else:
            file = None
            words = estimate(scene, short)
        words = [[token, round(a, 4), round(b, 4)] for token, a, b in words]
        durations.append(dict(file=file, seconds=seconds, frames=seconds * fps, hash=digest))
        timings.append(words)
        for group in caption_groups(words):
            captions.append((offset + group[0][1], offset + group[-1][2],
                             " ".join(word[0] for word in group)))
        offset += seconds
        if not short and number == 4:
            word, start, end = load(ROOT / "src/dots/timing.json")["long_subscribe"]["words"][0]
            captions.append((offset + 176 / 60 + start, offset + 176 / 60 + end, word))
            offset += 5
        print(f"{audio} S{number}: {'narration' if file else 'estimated cues'}", flush=True)
    save(folder / "durations.json", durations)
    save(folder / "words.json", timings)
    (folder / "captions.srt").write_text("\n".join(
        f"{i}\n{stamp(a)} --> {stamp(b)}\n{text}\n"
        for i, (a, b, text) in enumerate(captions, 1)
    ), encoding="utf-8")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("format", nargs="?", choices=("long", "short"))
    parser.add_argument("--scene", type=int)
    parser.add_argument("--env-file", type=Path)
    args = parser.parse_args()
    if args.scene is not None and args.format is None:
        parser.error("--scene requires long or short")
    key = key_from_file(args.env_file)
    for form in [args.format] if args.format else ["long", "short"]:
        build(form == "short", args.scene, key)
