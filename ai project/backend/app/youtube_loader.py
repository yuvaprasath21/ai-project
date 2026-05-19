import re

from youtube_transcript_api import YouTubeTranscriptApi


YOUTUBE_ID_PATTERNS = [
    r"youtu\.be/([A-Za-z0-9_-]{11})",
    r"youtube\.com/watch\?v=([A-Za-z0-9_-]{11})",
    r"youtube\.com/embed/([A-Za-z0-9_-]{11})",
    r"youtube\.com/shorts/([A-Za-z0-9_-]{11})",
]


def extract_video_id(url: str) -> str:
    for pattern in YOUTUBE_ID_PATTERNS:
        match = re.search(pattern, url)
        if match:
            return match.group(1)
    if re.fullmatch(r"[A-Za-z0-9_-]{11}", url.strip()):
        return url.strip()
    raise ValueError("Invalid YouTube URL or video ID")


def load_transcript(url: str) -> tuple[str, str]:
    video_id = extract_video_id(url)
    transcript = YouTubeTranscriptApi.get_transcript(video_id)
    lines = [item["text"].replace("\n", " ").strip() for item in transcript]
    text = " ".join(line for line in lines if line)
    if not text:
        raise ValueError("No transcript text found for this video")
    return video_id, text
