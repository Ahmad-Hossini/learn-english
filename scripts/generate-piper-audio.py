#!/usr/bin/env python3
"""Generate the complete offline lesson audio library with Piper TTS."""
import argparse, json, sys, wave
from pathlib import Path
from piper_tts import PiperVoice, SynthesisConfig

def valid_wav(path: Path) -> bool:
    try:
        with wave.open(str(path), "rb") as audio:
            return audio.getnframes() > 0 and audio.getnchannels() == 1
    except (wave.Error, OSError):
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
        if args.skip_existing and valid_wav(target):
            skipped += 1
            continue
        temporary = target.with_name(target.name + ".tmp")
        try:
            chunks = voice.synthesize(item["text"], syn_config=config)
            with wave.open(str(temporary), "wb") as audio:
                first = True
                for chunk in chunks:
                    if first:
                        audio.setnchannels(chunk.sample_channels)
                        audio.setsampwidth(chunk.sample_width)
                        audio.setframerate(chunk.sample_rate)
                        first = False
                    audio.writeframes(chunk.audio_int16_bytes)
            if not valid_wav(temporary):
                raise RuntimeError("Piper produced an empty or invalid WAV")
            temporary.replace(target)
        except Exception as error:
            temporary.unlink(missing_ok=True)
            print("Failed [" + str(index) + "/" + str(len(phrases)) + "] " + item["file"] + ": " + str(error), file=sys.stderr)
            return 1
        generated += 1
        if generated % 25 == 0 or index == len(phrases):
            print("Generated " + str(generated) + "/" + str(len(phrases)) + " Piper clips")
    expected_files = {item["file"] for item in phrases}
    removed = 0
    for old_file in output_dir.glob("*.wav"):
        if old_file.name not in expected_files:
            old_file.unlink()
            removed += 1
    if removed:
        print("Removed " + str(removed) + " obsolete audio files.")
    print("Audio generation complete. Generated: " + str(generated) + "; skipped: " + str(skipped) + "; total: " + str(len(phrases)) + ".")
    return 0
if __name__ == "__main__":
    raise SystemExit(main())
