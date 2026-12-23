"""Build Sycophancy audio, timing JSON and SRT (same voice, levels and options as tts_pricing.py).

    python3 tools/tts_sycophancy.py [long|short] [--scene N] [--env-file PATH]
Without ELEVENLABS_API_KEY, scenes that have no audio yet get estimated cues.
"""
from tts_pricing import main

if __name__ == "__main__":
    main(__doc__, episode="sycophancy", sting_after=3)
