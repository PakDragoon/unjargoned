"""Build Pricing audio, timing JSON and SRT. Requires FFmpeg/ffprobe for TTS.

Run from the checkout with:
    python tools/tts_pricing.py --env-file /path/to/private/.env
    python tools/tts_pricing.py long --scene 2
Without a key, generate estimated cues for scenes without valid generated audio.
"""
import argparse
from bisect import bisect_right
import hashlib
import json
import math
import os
import re
import subprocess
import tempfile
import time
from pathlib import Path
from urllib.error import HTTPError, URLError

from tts_models import MODEL, SETTINGS, VOICE, stamp, synthesize

ROOT = Path(__file__).resolve().parents[1]
NARRATION_LUFS = -25.5
LEAD_IN = .08
TAIL = .24
PAUSE = .42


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


def estimate(text):
    words, time = [], LEAD_IN
    for token in text.split():
        end = time + min(.54, .14 + .025 * len(token))
        words.append([token, time, end])
        time = end + (.28 if token.endswith((".", "?", "!")) else .035)
    return words, words[-1][2] + TAIL


def silence_cuts(source, duration, words):
    result = subprocess.run(
        ["ffmpeg", "-hide_banner", "-i", str(source), "-af", "silencedetect=noise=-48dB:d=0.60",
         "-f", "null", "-"], capture_output=True, text=True, check=True,
    )
    word_ends = [end for _, _, end in words]
    for match in re.finditer(r"silence_start: ([\d.]+).*?silence_end: ([\d.]+)", result.stderr, re.S):
        start, end = map(float, match.groups())
        if start < .05:
            cut = (0, min(end - LEAD_IN, words[0][1]))
        elif end >= duration - .10:
            cut = (max(start + TAIL, words[-1][2]), duration)
        else:
            # Only remove the quiet portion between two aligned words.
            index = bisect_right(word_ends, (start + end) / 2)
            if index == 0 or index == len(words):
                continue
            cut = (max(start + PAUSE / 2, words[index - 1][2]),
                   min(end - PAUSE / 2, words[index][1]))
        if cut[1] - cut[0] >= .04:
            yield cut


def shift_time(time, cuts):
    return time - sum(max(0, min(time, end) - start) for start, end in cuts)


def generate_take(text, key, source):
    for attempt in range(3):
        try:
            return synthesize(text, key, source, [])
        except (URLError, TimeoutError) as error:
            permanent = isinstance(error, HTTPError) and error.code not in (429, 500, 502, 503, 504)
            if attempt == 2 or permanent:
                raise
            time.sleep(2 ** attempt)


def narrate(text, key, destination):
    destination.parent.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory(dir=destination.parent) as directory:
        temporary = Path(directory)
        source = temporary / "take.mp3"
        words, seconds = generate_take(text, key, source)
        if not words or seconds <= 0:
            raise ValueError("ElevenLabs returned empty narration or alignment")
        cuts = list(silence_cuts(source, seconds, words))
        filters = []
        left = 0
        for right, next_start in [*cuts, (seconds, seconds)]:
            if right > left:
                filters.append(f"[0:a]atrim=start={left}:end={right},asetpts=PTS-STARTPTS[p{len(filters)}]")
            left = next_start
        segments = "".join(f"[p{i}]" for i in range(len(filters)))
        filters.append(f"{segments}concat=n={len(filters)}:v=0:a=1,"
                       f"loudnorm=I={NARRATION_LUFS}:TP=-2:LRA=11,apad=pad_dur={TAIL}[out]")
        mixed = temporary / "narration.mp3"
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(source),
                        "-filter_complex", ";".join(filters), "-map", "[out]",
                        "-ar", "48000", "-ac", "1", "-b:a", "128k", str(mixed)], check=True)
        duration = float(subprocess.check_output(
            ["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(mixed)]
        ))
        mixed.replace(destination)
    return [[word, shift_time(start, cuts), shift_time(end, cuts)] for word, start, end in words], duration


def caption_groups(words):
    group = []
    for word in words:
        if group and (len(group) == 6 or word[1] - group[-1][2] > .65):
            yield group
            group = []
        group.append(word)
    if group:
        yield group


def build(short, selected, key, staging, episode="pricing", sting_after=5):
    folder = ROOT / (f"src/shorts/{episode}" if short else f"src/{episode}")
    fps = 60 if short else 30
    audio = f"short_{episode}" if short else episode
    script = load(folder / "script.json")
    if selected is not None and not 1 <= selected <= len(script):
        raise ValueError(f"Scene must be between 1 and {len(script)}")
    old_durations = load(folder / "durations.json", [])
    old_words = load(folder / "words.json", [])
    durations, timings, captions = [], [], []
    pending_audio = []
    offset = 0
    for index, text in enumerate(script):
        number = index + 1
        file = f"audio/{audio}/s{number}.mp3"
        destination = ROOT / "public" / file
        digest = hashlib.sha256(json.dumps(
            [text, MODEL, VOICE, SETTINGS, NARRATION_LUFS, LEAD_IN, TAIL, PAUSE], ensure_ascii=False
        ).encode()).hexdigest()
        current = index < min(len(old_durations), len(old_words)) and (
            old_durations[index].get("hash") == digest
            and old_durations[index]["file"] == file and destination.is_file()
        )
        if key and (selected == number or (selected is None and not current)):
            staged = staging / destination.name
            words, seconds = narrate(text, key, staged)
            pending_audio.append((staged, destination))
        elif current:
            words = old_words[index]
            seconds = old_durations[index]["seconds"]
        else:
            file = None
            words, seconds = estimate(text)
        frames = math.ceil(seconds * fps - 1e-9)
        seconds = frames / fps
        words = [[token, round(min(a, seconds), 4), round(min(b, seconds), 4)] for token, a, b in words]
        durations.append(dict(file=file, seconds=seconds, frames=frames, hash=digest))
        timings.append(words)
        for group in caption_groups(words):
            captions.append((offset + group[0][1], offset + group[-1][2],
                             " ".join(word[0] for word in group)))
        offset += seconds
        if not short and number == sting_after:
            word, start, end = load(ROOT / "src/dots/timing.json")["long_subscribe"]["words"][0]
            captions.append((offset + 176 / 60 + start, offset + 176 / 60 + end, word))
            offset += 5
        print(f"{audio} S{number}: {'narration' if file else 'estimated cues'}", flush=True)
    for staged, destination in pending_audio:
        destination.parent.mkdir(parents=True, exist_ok=True)
        staged.replace(destination)
    save(folder / "durations.json", durations)
    save(folder / "words.json", timings)
    (folder / "captions.srt").write_text("\n".join(
        f"{i}\n{stamp(a)} --> {stamp(b)}\n{text}\n"
        for i, (a, b, text) in enumerate(captions, 1)
    ), encoding="utf-8")


def main(description, **episode):
    parser = argparse.ArgumentParser(description=description)
    parser.add_argument("format", nargs="?", choices=("long", "short"))
    parser.add_argument("--scene", type=int)
    parser.add_argument("--env-file", type=Path)
    args = parser.parse_args()
    if args.scene is not None and args.format is None:
        parser.error("--scene requires long or short")
    key = key_from_file(args.env_file)
    for form in [args.format] if args.format else ["long", "short"]:
        with tempfile.TemporaryDirectory(dir=ROOT / "public" / "audio") as directory:
            build(form == "short", args.scene, key, Path(directory), **episode)


if __name__ == "__main__":
    main(__doc__)
