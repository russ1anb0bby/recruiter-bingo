import { ImageResponse } from '@vercel/og';

export const config = { runtime: 'edge' };

const CELLS = [
  { e: "👋", t: "I came across your profile" },
  { e: "🚀", t: "Exciting opportunity at a top company" },
  { e: "🤫", t: "Can't disclose the company name yet" },
  { e: "💰", t: "Competitive salary" },
  { e: "🤝", t: "Are you open to new challenges?" },
  { e: "🤖", t: "Starts with 'I hope this message finds you well'" },
  { e: "⭐", t: "Your background is a perfect fit" },
  { e: "👀", t: "Role is totally different from your profile" },
  { e: "🏡", t: "Hybrid — 4 days in office" },
  { e: "🧠", t: "'synergy', 'leverage' and 'align' in one paragraph" },
  { e: "💫", t: "ChatGPT forgot to remove [insert candidate name]" },
  { e: "👨‍👩‍👧‍👦", t: "We're like a family here" },
  { e: "🆓", t: "FREE SPACE", f: true },
  { e: "🔁", t: "Just following up on my last message" },
  { e: "🦄", t: "Fast-paced startup environment" },
  { e: "🎯", t: "I have the perfect role for you" },
  { e: "📊", t: "Salary depends on experience" },
  { e: "🔗", t: "Hi [FIRST NAME], I noticed..." },
  { e: "📍", t: "Location: Zurich (actually Spreitenbach)" },
  { e: "🍕", t: "Perks: free fruit and ping pong" },
  { e: "💼", t: "Contract role sold as permanent" },
  { e: "⏰", t: "Urgent hire — open for 6 months" },
  { e: "📞", t: "Quick 15-min call? (lasts 45 min)" },
  { e: "✨", t: "'unique opportunity' (it is a support role)" },
  { e: "🙃", t: "We'll keep you in our talent pool" },
];

const TITLES = [
  { min: 0, t: "Untouched" },
  { min: 5, t: "Lightly Spammed" },
  { min: 10, t: "Seasoned Professional" },
  { min: 15, t: "Battle-Hardened" },
  { min: 20, t: "Recruiter Magnet" },
  { min: 24, t: "LEGENDARY FULL BOARD" },
];

export default async function handler(request) {
  const url = new URL(request.url);
  const b = (url.searchParams.get('b') || '0000000000001000000000000').padEnd(25, '0').slice(0, 25);

  let count = 0;
  for (let i = 0; i < 25; i++) {
    if (i !== 12 && b[i] === '1') count++;
  }

  let title = TITLES[0].t;
  for (const tt of TITLES) { if (count >= tt.min) title = tt.t; }

  const gridRows = [];
  for (let r = 0; r < 5; r++) {
    const cells = [];
    for (let c = 0; c < 5; c++) {
      const i = r * 5 + c;
      const cell = CELLS[i];
      const isChecked = b[i] === '1' || cell.f;
      const isFree = cell.f;

      cells.push(
        <div key={c} style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          borderRadius: '10px',
          padding: '6px 5px',
          position: 'relative',
          backgroundImage: isFree ? 'linear-gradient(135deg, #0077B5, #005885)' : 'none',
          backgroundColor: isFree ? '#0077B5' : (isChecked ? '#0c2d42' : '#1a1a24'),
          border: (isChecked && !isFree) ? '3px solid #0077B5' : '3px solid transparent',
          color: (isChecked || isFree) ? 'white' : '#b8b8c4',
        }}>
          <span style={{ fontSize: '24px', marginBottom: '2px' }}>{cell.e}</span>
          <span style={{
            fontSize: '11px',
            textAlign: 'center',
            lineHeight: '14px',
            fontWeight: isFree ? 800 : 400,
          }}>
            {cell.t}
          </span>
          {isFree ? (
            <span style={{ fontSize: '8px', opacity: 0.65, marginTop: '2px' }}>
              they didn't read your profile
            </span>
          ) : null}
          {(isChecked && !isFree) ? (
            <span style={{
              position: 'absolute',
              top: '4px',
              right: '7px',
              fontSize: '13px',
              fontWeight: 800,
              color: '#0077B5',
            }}>&#10003;</span>
          ) : null}
        </div>
      );
    }

    gridRows.push(
      <div key={r} style={{ display: 'flex', gap: '4px', flex: 1 }}>
        {cells}
      </div>
    );
  }

  return new ImageResponse(
    (
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        width: '100%',
        height: '100%',
        backgroundColor: '#0a0a0f',
        padding: '36px',
        fontFamily: 'sans-serif',
      }}>
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          backgroundImage: 'linear-gradient(135deg, #0077B5, #005885)',
          borderRadius: '16px',
          padding: '22px',
          marginBottom: '10px',
        }}>
          <span style={{ fontSize: '34px', fontWeight: 800, color: 'white' }}>
            Recruiter Bingo
          </span>
        </div>

        <div style={{
          display: 'flex',
          justifyContent: 'center',
          marginBottom: '14px',
          color: 'rgba(255,255,255,0.5)',
          fontSize: '18px',
          fontWeight: 600,
        }}>
          {count}/24 — {title}
        </div>

        <div style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '4px',
          flex: 1,
        }}>
          {gridRows}
        </div>

        <div style={{
          display: 'flex',
          justifyContent: 'center',
          marginTop: '14px',
          color: 'rgba(255,255,255,0.3)',
          fontSize: '14px',
        }}>
          How spammed are you? — linkedin.com/in/tislenko
        </div>
      </div>
    ),
    {
      width: 1080,
      height: 1080,
      emoji: 'fluent',
    }
  );
}
