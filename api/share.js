export default function handler(req, res) {
  const b = req.query.b || '0000000000001000000000000';
  const bits = b.padEnd(25, '0').slice(0, 25);

  let count = 0;
  for (let i = 0; i < 25; i++) {
    if (i !== 12 && bits[i] === '1') count++;
  }

  const titles = [
    { min: 0, t: "Untouched" },
    { min: 5, t: "Lightly Spammed" },
    { min: 10, t: "Seasoned Professional" },
    { min: 15, t: "Battle-Hardened" },
    { min: 20, t: "Recruiter Magnet" },
    { min: 24, t: "LEGENDARY FULL BOARD" },
  ];
  let title = titles[0].t;
  for (const tt of titles) { if (count >= tt.min) title = tt.t; }

  const proto = req.headers['x-forwarded-proto'] || 'https';
  const host = req.headers['x-forwarded-host'] || req.headers.host;
  const base = proto + '://' + host;

  const ogImage = base + '/api/og?b=' + encodeURIComponent(bits);
  const redirect = base + '/?b=' + encodeURIComponent(bits);
  const pageTitle = 'Recruiter Bingo: ' + count + '/24 - ' + title;
  const desc = 'How spammed are you? Tap the messages you have received and share your score.';

  const html = '<!DOCTYPE html>\n'
    + '<html lang="en"><head>\n'
    + '<meta charset="UTF-8">\n'
    + '<title>' + pageTitle + '</title>\n'
    + '<meta property="og:title" content="' + pageTitle + '">\n'
    + '<meta property="og:description" content="' + desc + '">\n'
    + '<meta property="og:image" content="' + ogImage + '">\n'
    + '<meta property="og:image:width" content="1080">\n'
    + '<meta property="og:image:height" content="1080">\n'
    + '<meta property="og:type" content="website">\n'
    + '<meta property="og:url" content="' + base + '/s/' + bits + '">\n'
    + '<meta name="twitter:card" content="summary_large_image">\n'
    + '<meta name="twitter:title" content="' + pageTitle + '">\n'
    + '<meta name="twitter:description" content="' + desc + '">\n'
    + '<meta name="twitter:image" content="' + ogImage + '">\n'
    + '<meta http-equiv="refresh" content="0;url=' + redirect + '">\n'
    + '<style>body{background:#0a0a0f;color:#fff;font-family:sans-serif;display:flex;align-items:center;justify-content:center;height:100vh;margin:0}a{color:#0077B5}</style>\n'
    + '</head><body>\n'
    + '<p>Loading your bingo card... <a href="' + redirect + '">Click here</a> if not redirected.</p>\n'
    + '</body></html>';

  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.setHeader('Cache-Control', 'public, max-age=3600, s-maxage=3600');
  res.status(200).send(html);
}
