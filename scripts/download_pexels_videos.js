require('dotenv').config();
const fs = require('fs');
const path = require('path');
const https = require('https');

const API_KEY = process.env.PEXELS_API_KEY;
if (!API_KEY) {
  console.error('PEXELS_API_KEY가 .env에 없습니다. https://www.pexels.com/api/ 에서 무료 발급 후 .env에 추가하세요.');
  process.exit(1);
}

const DATE = process.argv[2] || new Date().toISOString().slice(2, 10).replace(/-/g, '');
const OUT_DIR = path.join(__dirname, '..', 'video', DATE);
fs.mkdirSync(OUT_DIR, { recursive: true });

const QUERIES = [
  { id: '01', q: 'spring camping tent', orientation: 'portrait' },
  { id: '02', q: 'yellow pollen fabric',  orientation: 'portrait' },
  { id: '03', q: 'pollen macro close up',  orientation: 'portrait' },
  { id: '04', q: 'person sneezing allergy', orientation: 'portrait' },
  { id: '05', q: 'camper looking at tent',  orientation: 'portrait' },
  { id: '06', q: 'dirty tent fabric',       orientation: 'portrait' },
  { id: '07', q: 'inspecting fabric textile', orientation: 'portrait' },
  { id: '08', q: 'expert checking quality',   orientation: 'portrait' },
  { id: '09', q: 'high pressure water cleaning', orientation: 'portrait' },
  { id: '10', q: 'fabric washing close up',      orientation: 'portrait' },
  { id: '11', q: 'waterproof spray coating',     orientation: 'portrait' },
  { id: '12', q: 'water beading fabric',         orientation: 'portrait' },
  { id: '13', q: 'happy family camping',         orientation: 'portrait' },
  { id: '14', q: 'sunset camping nature',        orientation: 'portrait' },
];

function pickBestFile(videoFiles) {
  const hd = videoFiles.filter(f => f.quality === 'hd' && f.width && f.height);
  const sd = videoFiles.filter(f => f.quality === 'sd' && f.width && f.height);
  const pool = hd.length ? hd : sd.length ? sd : videoFiles;
  return pool.sort((a, b) => (b.width * b.height) - (a.width * a.height))[0];
}

function pickBestPortrait(videos) {
  const portrait = videos.filter(v => v.height >= v.width);
  return (portrait.length ? portrait : videos)[0];
}

async function searchPexels(query, orientation) {
  const url = `https://api.pexels.com/videos/search?query=${encodeURIComponent(query)}&per_page=15&orientation=${orientation}`;
  const res = await fetch(url, { headers: { Authorization: API_KEY } });
  if (!res.ok) throw new Error(`API ${res.status}: ${await res.text()}`);
  return res.json();
}

function downloadFile(url, dest) {
  return new Promise((resolve, reject) => {
    const file = fs.createWriteStream(dest);
    https.get(url, (res) => {
      if (res.statusCode !== 200) {
        file.close(); fs.unlink(dest, () => {});
        return reject(new Error(`Download ${res.statusCode}`));
      }
      res.pipe(file);
      file.on('finish', () => file.close(resolve));
    }).on('error', (err) => { fs.unlink(dest, () => {}); reject(err); });
  });
}

(async () => {
  const summary = [];
  for (const item of QUERIES) {
    process.stdout.write(`[${item.id}] "${item.q}" 검색 중... `);
    try {
      const data = await searchPexels(item.q, item.orientation);
      if (!data.videos || data.videos.length === 0) {
        console.log('결과 없음 ❌');
        summary.push({ ...item, status: 'no_results' });
        continue;
      }
      const video = pickBestPortrait(data.videos);
      const file = pickBestFile(video.video_files);
      const safeQ = item.q.replace(/\s+/g, '_');
      const filename = `${item.id}_${safeQ}.mp4`;
      const dest = path.join(OUT_DIR, filename);
      console.log(`다운로드 (${file.width}x${file.height})`);
      await downloadFile(file.link, dest);
      summary.push({ ...item, status: 'ok', filename, source: video.url, photographer: video.user.name });
    } catch (e) {
      console.log(`실패: ${e.message}`);
      summary.push({ ...item, status: 'error', error: e.message });
    }
  }

  const credits = summary
    .filter(s => s.status === 'ok')
    .map(s => `${s.id}. ${s.filename} — ${s.photographer} (${s.source})`)
    .join('\n');
  fs.writeFileSync(path.join(OUT_DIR, 'CREDITS.txt'),
    `Pexels Stock Videos — ${DATE}\nLicense: Pexels License (https://www.pexels.com/license/)\n\n${credits}\n`);

  const ok = summary.filter(s => s.status === 'ok').length;
  console.log(`\n완료: ${ok}/${QUERIES.length}개 다운로드 → ${OUT_DIR}`);
})();
