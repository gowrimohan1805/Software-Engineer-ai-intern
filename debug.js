async function debug() {
    const res = await fetch('https://www.youtube.com/watch?v=aircAruvnKk');
    const html = await res.text();
    const match = html.match(/"captionTracks":(\[.*?\])/);
    const track = JSON.parse(match[1])[0];
    const xmlRes = await fetch(track.baseUrl);
    const output = await xmlRes.text();
    require('fs').writeFileSync('d:/ai project/debug.xml', output);
    console.log(output.substring(0, 500));
}
debug();
