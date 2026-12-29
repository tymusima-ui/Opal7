export const maxDuration = 60;
export default async function handler(req, res) {
  const token = process.env.APIFY_TOKEN;
  const url = 'https://api.apify.com/v2/acts/clockworks~tiktok-scraper/run-sync-get-dataset-items?token=' + token;
  const r = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      hashtags: ['tiktokmademebuyit', 'dropshipping', 'amazonfinds'],
      resultsPerPage: 10,
      shouldDownloadVideos: false,
      shouldDownloadCovers: false
    })
  });
  const data = await r.json();
  if (!Array.isArray(data)) return res.json({ error: data });
  const videos = data.map(v => ({
    desc: v.text,
    views: v.playCount,
    likes: v.diggCount,
    shares: v.shareCount,
    author: v.authorMeta?.name,
    link: v.webVideoUrl,
    cover: v.videoMeta?.coverUrl
  })).sort((a, b) => b.views - a.views);
  res.json({ count: videos.length, videos });
}
