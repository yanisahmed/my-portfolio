import { ImageResponse } from 'next/og';
import { site } from '@/content/site';

export const alt = `${site.name} — ${site.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

/** Static Open Graph / Twitter card image, generated at build time. */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          backgroundColor: '#08090c',
          backgroundImage:
            'radial-gradient(circle at 82% 18%, rgba(77,124,254,0.28) 0%, transparent 46%), radial-gradient(circle at 12% 92%, rgba(139,92,246,0.20) 0%, transparent 46%)',
          padding: 72,
          fontFamily: 'sans-serif',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 16,
            color: '#6b7385',
            fontSize: 22,
            letterSpacing: 4,
            textTransform: 'uppercase',
          }}
        >
          <span style={{ color: '#4d7cfe' }}>SOFTWARE ENGINEER</span>
          <span style={{ color: '#2c3342' }}>/</span>
          <span>FULL-STACK WEB DEVELOPER</span>
        </div>

        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            color: '#f2f3f5',
            fontSize: 72,
            lineHeight: 1.05,
            letterSpacing: -2,
          }}
        >
          <span>{site.name}</span>
          <span style={{ color: '#a8afbd', fontSize: 38, letterSpacing: -1 }}>
            {site.tagline}
          </span>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderTop: '1px solid #1e232e',
            paddingTop: 28,
            color: '#6b7385',
            fontSize: 24,
          }}
        >
          <span style={{ color: '#4d7cfe' }}>{site.email}</span>
          <span>10+ years · {site.location}</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
