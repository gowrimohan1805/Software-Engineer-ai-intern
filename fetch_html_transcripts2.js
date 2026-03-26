const fs = require('fs');

const videos = {
    "3Blue1Brown_NN": "aircAruvnKk",
    "3Blue1Brown_Transformers": "wjZofJX0v4M",
    "CampusX_DL": "fHF22Wxuyw4",
    "CodeWithHarry_DL": "C6YtPJxNULA"
};

async function fetchTranscript(vid) {
    const res = await fetch(`https://www.youtube.com/watch?v=${vid}`);
    const html = await res.text();
    
    // Look for captionTracks directly instead of the whole ytInitialPlayerResponse JSON
    // "captionTracks":[{"baseUrl":"https://...","name":{"simpleText":"English"},...}]
    const captionTracksMatch = html.match(/"captionTracks":(\[.*?\])/);
    if (!captionTracksMatch) {
        throw new Error("Could not find captionTracks");
    }
    
    const captionTracks = JSON.parse(captionTracksMatch[1]);
    
    // Prefer English, then Hindi
    let track = captionTracks.find(t => t.languageCode === 'en' || t.languageCode.startsWith('en')) 
             || captionTracks.find(t => t.languageCode === 'hi') 
             || captionTracks[0];
             
    console.log(`Using track: ${track.languageCode} (${track.name?.simpleText || 'unknown'})`);
    
    const xmlUrl = track.baseUrl;
    const xmlRes = await fetch(xmlUrl);
    const xmlText = await xmlRes.text();
    
    // Simple XML parsing
    const matches = [...xmlText.matchAll(/<text start="([^"]+)" dur="([^"]+)">(.*?)<\/text>/g)];
    
    let transcript = matches.map(m => {
        const start = parseFloat(m[1]);
        const dur = parseFloat(m[2]);
        const text = m[3]
			.replace(/&amp;/g, '&')
			.replace(/&lt;/g, '<')
			.replace(/&gt;/g, '>')
			.replace(/&#39;/g, "'")
			.replace(/&quot;/g, '"');
        return `[${start.toFixed(2)} - ${(start+dur).toFixed(2)}] ${text}`;
    }).join('\n');
    
    return transcript;
}

async function main() {
    for (const [name, vid] of Object.entries(videos)) {
        try {
            console.log(`Fetching ${name}...`);
            const transcript = await fetchTranscript(vid);
            fs.writeFileSync(`d:/ai project/${name}.txt`, transcript);
            console.log(`Saved ${name}.txt`);
        } catch (e) {
            console.error(`Error on ${name}:`, e.message);
            // write the html to debug
            // const res = await fetch(`https://www.youtube.com/watch?v=${vid}`);
            // fs.writeFileSync(`d:/ai project/${name}_debug.html`, await res.text());
        }
    }
}

main();
