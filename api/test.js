export default function handler(req, res) {
  res.json({ ok: !!process.env.APIFY_TOKEN });
}
