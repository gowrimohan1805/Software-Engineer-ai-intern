import json
from youtube_transcript_api import YouTubeTranscriptApi
from youtube_transcript_api.formatters import JSONFormatter

videos = {
    "3Blue1Brown_NN": "aircAruvnKk",
    "3Blue1Brown_Transformers": "wjZofJX0v4M",
    "CampusX_DL": "fHF22Wxuyw4",
    "CodeWithHarry_DL": "C6YtPJxNULA"
}

for name, vid in videos.items():
    try:
        transcript_list = YouTubeTranscriptApi().list(vid)
        try:
            # Prefer English first, then Hindi (since 2 videos are in Hindi)
            transcript = transcript_list.find_transcript(['en', 'en-US', 'hi'])
            data = transcript.fetch()
        except Exception as e:
            # Fallback to the first available transcript
            data = []
            for t in transcript_list:
                data = t.fetch()
                break
                
        with open(f"d:/ai project/{name}.json", "w", encoding="utf-8") as f:
            f.write(JSONFormatter().format_transcript(data))
        print(f"Successfully fetched {name}")
    except Exception as e:
        print(f"Failed to fetch {name}: {e}")
