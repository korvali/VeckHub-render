#!/usr/bin/env python3
"""
Pre-build an estimated timeline.json and veckhub.srt so the Remotion project
is immediately valid in Remotion Studio / TypeScript before running online edge-tts.
When GitHub Actions or local CLI runs `scripts/generate_tts.py`, these files are
overwritten with 100% exact id-ID-ArdiNeural audio durations and word boundaries.
"""

import json
import math
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SCRIPT_PATH = ROOT / "scripts" / "narration_script.json"
TIMELINE_PATH = ROOT / "src" / "data" / "timeline.json"
SRT_PATH = ROOT / "public" / "subtitles" / "veckhub.srt"


def format_srt_time(ms: float) -> str:
    ms_int = max(0, int(round(ms)))
    h = ms_int // 3_600_000
    ms_int %= 3_600_000
    m = ms_int // 60_000
    ms_int %= 60_000
    s = ms_int // 1_000
    rem = ms_int % 1_000
    return f"{h:02d}:{m:02d}:{s:02d},{rem:03d}"


def build_cues(text: str, lead_in_ms: int, words_per_sec: float = 2.55):
    raw_words = text.split()
    cursor = 0.0
    word_entries = []
    for w in raw_words:
        clean = w.strip(".,!?;:")
        base_dur = (1000.0 / words_per_sec) * (0.72 + 0.065 * len(clean))
        pause = 0.0
        if w.endswith((".", "!", "?")):
            pause = 320.0
        elif w.endswith((",", ";", ":")):
            pause = 170.0
        word_entries.append({
            "text": w,
            "startMs": round(cursor),
            "endMs": round(cursor + base_dur),
        })
        cursor += base_dur + pause

    audio_ms = round(cursor)

    cues = []
    buf = []
    char_count = 0
    def flush():
        nonlocal buf, char_count
        if not buf:
            return
        cues.append({
            "text": " ".join(x["text"] for x in buf),
            "startMs": buf[0]["startMs"] + lead_in_ms,
            "endMs": buf[-1]["endMs"] + lead_in_ms + 80,
            "words": [
                {
                    "text": x["text"],
                    "startMs": x["startMs"] + lead_in_ms,
                    "endMs": x["endMs"] + lead_in_ms,
                }
                for x in buf
            ],
        })
        buf = []
        char_count = 0

    for w in word_entries:
        next_chars = char_count + len(w["text"]) + (1 if buf else 0)
        if buf and (len(buf) >= 8 or next_chars > 46):
            flush()
        buf.append(w)
        char_count = sum(len(x["text"]) for x in buf) + max(0, len(buf) - 1)
        if w["text"].endswith((".", "!", "?", ";")) and len(buf) >= 3:
            flush()
        elif w["text"].endswith(",") and len(buf) >= 6:
            flush()
    flush()

    for i in range(len(cues) - 1):
        if cues[i]["endMs"] > cues[i + 1]["startMs"]:
            cues[i]["endMs"] = max(cues[i]["startMs"] + 120, cues[i + 1]["startMs"] - 20)

    return audio_ms, cues


def main():
    with open(SCRIPT_PATH, "r", encoding="utf-8") as f:
        script = json.load(f)

    fps = int(script.get("fps", 30))
    lead_in_ms = int(script.get("leadInMs", 350))
    tail_out_ms = int(script.get("tailOutMs", 750))

    scenes_out = []
    srt_lines = []
    srt_idx = 1
    current_frame = 0
    total_words = 0

    for scene in script["scenes"]:
        total_words += len(scene["narration"].split())
        audio_ms, cues = build_cues(scene["narration"], lead_in_ms=lead_in_ms)
        total_scene_ms = lead_in_ms + audio_ms + tail_out_ms
        dur_frames = math.ceil((total_scene_ms / 1000.0) * fps)
        global_start_ms = (current_frame / fps) * 1000.0

        for cue in cues:
            srt_lines.append(str(srt_idx))
            srt_lines.append(
                f"{format_srt_time(global_start_ms + cue['startMs'])} --> "
                f"{format_srt_time(global_start_ms + cue['endMs'])}"
            )
            srt_lines.append(cue["text"])
            srt_lines.append("")
            srt_idx += 1

        scenes_out.append({
            "id": scene["id"],
            "chapter": scene["chapter"],
            "title": scene["title"],
            "subtitle": scene["subtitle"],
            "narration": scene["narration"],
            "audioFile": f"audio/{scene['id']}.mp3",
            "hasAudio": False,
            "leadInMs": lead_in_ms,
            "audioDurationMs": audio_ms,
            "durationMs": round((dur_frames / fps) * 1000.0),
            "startFrame": current_frame,
            "durationInFrames": dur_frames,
            "cues": cues,
        })
        current_frame += dur_frames

    total_ms = round((current_frame / fps) * 1000.0)
    timeline = {
        "title": script["title"],
        "voice": script["voice"],
        "rate": script["rate"],
        "fps": fps,
        "width": int(script.get("width", 1920)),
        "height": int(script.get("height", 1080)),
        "totalFrames": current_frame,
        "totalDurationMs": total_ms,
        "isEstimatedTiming": True,
        "scenes": scenes_out,
    }

    TIMELINE_PATH.parent.mkdir(parents=True, exist_ok=True)
    with open(TIMELINE_PATH, "w", encoding="utf-8") as f:
        json.dump(timeline, f, ensure_ascii=False, indent=2)

    SRT_PATH.parent.mkdir(parents=True, exist_ok=True)
    with open(SRT_PATH, "w", encoding="utf-8") as f:
        f.write("\n".join(srt_lines))

    mins = int((total_ms / 1000.0) // 60)
    secs = (total_ms / 1000.0) % 60
    print(f"Total words: {total_words}")
    print(f"Estimated duration: {mins}m {secs:.1f}s ({current_frame} frames @ {fps} fps)")
    for s in scenes_out:
        print(f"  {s['id']:20s}: {s['durationMs']/1000.0:5.1f}s ({s['durationInFrames']:4d} frames, {len(s['cues']):2d} cues)")


if __name__ == "__main__":
    main()
