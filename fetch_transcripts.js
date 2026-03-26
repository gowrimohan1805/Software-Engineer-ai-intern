const { YoutubeTranscript } = require('youtube-transcript');
const fs = require('fs');

const videos = {
    "3Blue1Brown_NN": "aircAruvnKk",
    "3Blue1Brown_Transformers": "wjZofJX0v4M",
    "CampusX_DL": "fHF22Wxuyw4",
    "CodeWithHarry_DL": "C6YtPJxNULA"
};

async function fetchAll() {
    for (const [name, vid] of Object.entries(videos)) {
        try {
            console.log(`Fetching ${name}...`);
            const transcript = await YoutubeTranscript.fetchTranscript(vid);
            fs.writeFileSync(`d:/ai project/${name}.json`, JSON.stringify(transcript, null, 2));
            console.log(`Successfully fetched ${name}`);
        } catch (error) {
            console.error(`Failed to fetch ${name}:`, error);
        }
    }
}

fetchAll();
