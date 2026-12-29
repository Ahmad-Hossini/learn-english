#!/usr/bin/env python3
"""Generate compact offline lesson MP3 audio with Piper TTS."""
import argparse
import json
import shutil
import subprocess
import sys
import wave
from pathlib import Path
from piper_tts import PiperVoice, SynthesisConfig


def valid_mp3(path: Path) -> bool:
    try:
        with path.open("rb") as stream:
            header = stream.read(2)
        return path.stat().st_size > 100 and len(header) == 2 and header[0] == 0xFF and (header[1] & 0xE0) == 0xE0
    except OSError:
        return False


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("--model", default=".piper-voices/en_US-ljspeech-medium.onnx")
    parser.add_argument("--manifest", default=".audio-build/manifest.json")
    parser.add_argument("--output", default="public/audio")
    parser.add_argument("--skip-existing", action="store_true")
    args = parser.parse_args()
    model, manifest_path, output_dir = Path(args.model), Path(args.manifest), Path(args.output)
    if not model.is_file():
        print("Piper model not found: " + str(model), file=sys.stderr)
        print("Install piper-tts and download en_US-ljspeech-medium first.", file=sys.stderr)
        return 2
    if not shutil.which("ffmpeg"):
        print("FFmpeg is required to encode compact MP3 files. Install ffmpeg first.", file=sys.stderr)
        return 2
    if not manifest_path.is_file():
        print("Audio manifest missing. Run npm run audio:manifest first.", file=sys.stderr)
        return 2

    phrases = json.loads(manifest_path.read_text(encoding="utf-8"))
    output_dir.mkdir(parents=True, exist_ok=True)
    print("Loading Piper voice once: " + str(model))
    voice = PiperVoice.load(str(model))
    config = SynthesisConfig(length_scale=1.0, sentence_silence=0.12)
    generated = skipped = 0

    for index, item in enumerate(phrases, start=1):
        target = output_dir / item["file"]
        if args.skip_existing and valid_mp3(target):
            skipped += 1
            continue
        temporary_wav = target.with_name(target.stem + ".source.wav")
        temporary_mp3 = target.with_name(target.stem + ".tmp.mp3")
        try:
            temporary_wav.unlink(missing_ok=True)
            temporary_mp3.unlink(missing_ok=True)
            chunks = voice.synthesize(item["text"], syn_config=config)
            with wave.open(str(temporary_wav), "wb") as audio:
                first = True
                for chunk in chunks:
                    if first:
                        audio.setnchannels(chunk.sample_channels)
                        audio.setsampwidth(chunk.sample_width)
                        audio.setframerate(chunk.sample_rate)
                        first = False
                    audio.writeframes(chunk.audio_int16_bytes)
            if not temporary_wav.is_file() or temporary_wav.stat().st_size <= 44:
                raise RuntimeError("Piper produced an empty or invalid WAV")
            subprocess.run(
                ["ffmpeg", "-v", "error", "-y", "-i", str(temporary_wav),
                 "-ac", "1", "-ar", str(voice.config.sample_rate),
                 "-c:a", "libmp3lame", "-b:a", "64k", "-write_xing", "0",
                 "-id3v2_version", "0", str(temporary_mp3)],
                check=True, stdout=subprocess.DEVNULL, stderr=subprocess.PIPE,
            )
            if not valid_mp3(temporary_mp3):
                raise RuntimeError("FFmpeg produced an invalid MP3")
            temporary_mp3.replace(target)
            temporary_wav.unlink(missing_ok=True)
        except Exception as error:
            temporary_wav.unlink(missing_ok=True)
            temporary_mp3.unlink(missing_ok=True)
            print("Failed [" + str(index) + "/" + str(len(phrases)) + "] " + item["file"] + ": " + str(error), file=sys.stderr)
            return 1
        generated += 1
        if generated % 25 == 0 or index == len(phrases):
            print("Generated " + str(generated) + "/" + str(len(phrases)) + " Piper MP3 clips")

    expected_files = {item["file"] for item in phrases}
    removed = 0
    for old_file in output_dir.glob("*.mp3"):
        if old_file.name not in expected_files:
            old_file.unlink()
            removed += 1
    for old_wav in output_dir.glob("*.wav"):
        old_wav.unlink()
        removed += 1
    if removed:
        print("Removed " + str(removed) + " obsolete WAV/MP3 audio files.")
    print("Audio generation complete. Generated: " + str(generated) + "; skipped: " + str(skipped) + "; total: " + str(len(phrases)) + ".")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
