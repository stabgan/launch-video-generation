import React from 'react';
import {
  AbsoluteFill,
  Easing,
  Img,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { CUES } from './cues';
import {
  CHANNELS,
  DOWNLOAD_POINTS,
  MILESTONES,
  TOTALS,
} from './metrics';

const C = {
  bg: '#F7F2EA',
  bg2: '#EEEAF2',
  bg3: '#EAF0EB',
  ink: '#1C1B19',
  inkSoft: '#4A443F',
  muted: '#77706A',
  dim: '#A89E95',
  line: 'rgba(28,27,25,0.10)',
  card: 'rgba(255,252,247,0.78)',
  cardStrong: 'rgba(255,252,247,0.94)',
  peach: '#E3B8AB',
  peachDeep: '#B36B58',
  peachSoft: '#F2E1DA',
  sky: '#B9CBDD',
  skyDeep: '#5F7B95',
  skySoft: '#E5EEF5',
  mint: '#BFD2C1',
  mintDeep: '#637E66',
  mintSoft: '#E5EEE4',
  lavender: '#C6BBD6',
  lavenderDeep: '#76698B',
  lavenderSoft: '#EAE5F0',
  butter: '#E3D5A8',
  butterDeep: '#95803F',
  butterSoft: '#F3EEDD',
  rose: '#E1BDC6',
  roseDeep: '#A26370',
  roseSoft: '#F3E4E8',
};

const FONT = 'Poppins, Arial, sans-serif';
const BODY = 'Lora, Georgia, serif';
const MONO = '"SF Mono", Menlo, Consolas, monospace';

const clamp = { extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const };
const easeOut = Easing.out(Easing.cubic);
const easeInOut = Easing.inOut(Easing.cubic);
const easeIn = Easing.in(Easing.cubic);

function anim(frame: number, start: number, duration = 18, easing = easeOut) {
  return interpolate(frame, [start, start + duration], [0, 1], { ...clamp, easing });
}

type IconName =
  | 'chat'
  | 'vision'
  | 'audio'
  | 'video'
  | 'speech'
  | 'embed'
  | 'rerank'
  | 'decide'
  | 'star'
  | 'check'
  | 'download'
  | 'github'
  | 'spark';

const ICONS: Record<IconName, React.ReactNode> = {
  chat: (
    <path d="M4 5.5h16v10.2H9.4L4.8 19v-3.3H4z" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" />
  ),
  vision: (
    <>
      <path d="M2.5 12s3.6-5.6 9.5-5.6S21.5 12 21.5 12s-3.6 5.6-9.5 5.6S2.5 12 2.5 12z" fill="none" stroke="currentColor" strokeWidth="2.2" />
      <circle cx="12" cy="12" r="2.8" fill="currentColor" />
    </>
  ),
  audio: (
    <path d="M4 14v-4M8 17V7M12 19V5M16 16V8M20 13v-2" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" />
  ),
  video: (
    <>
      <rect x="3" y="5.5" width="13" height="13" rx="3" fill="none" stroke="currentColor" strokeWidth="2.2" />
      <path d="M16 10l5-3v10l-5-3z" fill="currentColor" />
    </>
  ),
  speech: (
    <>
      <rect x="8.5" y="3" width="7" height="11" rx="3.5" fill="none" stroke="currentColor" strokeWidth="2.2" />
      <path d="M5.5 11.5a6.5 6.5 0 0013 0M12 18v3M9 21h6" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
    </>
  ),
  embed: (
    <>
      <circle cx="6" cy="7" r="2" fill="currentColor" />
      <circle cx="18" cy="6" r="2" fill="currentColor" />
      <circle cx="9" cy="17" r="2" fill="currentColor" />
      <circle cx="18" cy="15" r="2" fill="currentColor" />
      <path d="M7.5 8l8.5-1.5M7 9l1.5 6M11 16.5l5-1.2M18 8v5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </>
  ),
  rerank: (
    <>
      <path d="M4 7h9M4 12h6M4 17h4" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M17 8l3 3-3 3" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  decide: (
    <>
      <path d="M4 12.5l5 5L20 6.5" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  star: (
    <path d="M12 2.8l2.8 5.7 6.3.9-4.6 4.4 1.1 6.2L12 17l-5.6 3 1.1-6.2L2.9 9.4l6.3-.9z" fill="currentColor" />
  ),
  check: (
    <path d="M4.5 12.5l4.7 4.7L19.5 6.8" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
  ),
  download: (
    <>
      <path d="M12 3v12M7 10l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M4 20h16" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
    </>
  ),
  github: (
    <path d="M12 2.4a9.6 9.6 0 00-3 18.7c.5.1.7-.2.7-.5v-1.8c-2.7.6-3.3-1.2-3.3-1.2-.4-1.1-1-1.4-1-1.4-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.4 1.1 3 .8.1-.7.4-1.1.7-1.4-2.2-.3-4.5-1.1-4.5-4.8 0-1.1.4-2 1-2.7-.1-.3-.4-1.3.1-2.6 0 0 .8-.3 2.7 1a9.2 9.2 0 015 0c1.9-1.3 2.7-1 2.7-1 .5 1.3.2 2.3.1 2.6.6.7 1 1.6 1 2.7 0 3.7-2.3 4.5-4.5 4.8.4.3.7 1 .7 1.9v2.8c0 .3.2.6.7.5A9.6 9.6 0 0012 2.4z" fill="currentColor" />
  ),
  spark: (
    <path d="M12 2l1.8 6.2L20 10l-6.2 1.8L12 18l-1.8-6.2L4 10l6.2-1.8z" fill="currentColor" />
  ),
};

function Icon({ name, color, size = 28 }: { name: IconName; color: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" style={{ color, display: 'block' }}>
      {ICONS[name]}
    </svg>
  );
}

function Backdrop({ frame }: { frame: number }) {
  const drift = (frame * 0.22) % 80;
  return (
    <AbsoluteFill style={{ background: `linear-gradient(145deg, ${C.bg} 0%, ${C.bg2} 48%, ${C.bg3} 100%)`, overflow: 'hidden' }}>
      <div style={{
        position: 'absolute', inset: 0,
        background: `radial-gradient(ellipse 980px 680px at 10% 2%, rgba(227,184,171,0.42), transparent 68%),
          radial-gradient(ellipse 860px 620px at 94% 10%, rgba(185,203,221,0.34), transparent 66%),
          radial-gradient(ellipse 820px 580px at 72% 96%, rgba(191,210,193,0.32), transparent 68%),
          radial-gradient(ellipse 760px 520px at 12% 90%, rgba(198,187,214,0.30), transparent 70%)`,
      }} />
      <div style={{
        position: 'absolute', width: 1180, height: 1180, left: '50%', top: '50%',
        borderRadius: '50%', filter: 'blur(86px)', opacity: 0.60,
        background: 'conic-gradient(from 210deg, rgba(227,184,171,0.26), rgba(198,187,214,0.26), rgba(191,210,193,0.22), rgba(185,203,221,0.24), rgba(227,184,171,0.26))',
        transform: `translate(-50%, -50%) translate(${Math.sin(frame / 90) * 34}px, ${Math.cos(frame / 110) * 24}px) rotate(${frame * 0.05}deg)`,
      }} />
      <div style={{
        position: 'absolute', width: 820, height: 820, right: -280, top: -460,
        borderRadius: '50%', border: '2px solid rgba(118,105,139,0.12)',
        boxShadow: '0 0 0 70px rgba(255,255,255,0.10), 0 0 0 150px rgba(227,184,171,0.10)',
        transform: `rotate(${frame * 0.11}deg)`,
      }} />
      <div style={{
        position: 'absolute', width: 560, height: 560, left: -200, bottom: -360,
        borderRadius: 160, background: 'linear-gradient(145deg, rgba(185,203,221,0.22), rgba(198,187,214,0.16))',
        transform: `rotate(${-16 + frame * 0.04}deg)`,
      }} />
      <div style={{
        position: 'absolute', inset: -90,
        backgroundImage: 'linear-gradient(rgba(28,27,25,0.028) 1px, transparent 1px), linear-gradient(90deg, rgba(28,27,25,0.028) 1px, transparent 1px)',
        backgroundSize: '88px 88px', transform: `translateY(${drift}px)`,
        maskImage: 'radial-gradient(ellipse at center, black 14%, transparent 76%)',
        WebkitMaskImage: 'radial-gradient(ellipse at center, black 14%, transparent 76%)',
      }} />
      <svg width="1920" height="1080" style={{ position: 'absolute', inset: 0, opacity: 0.8 }}>
        <path d="M-80 760 C 300 540, 630 880, 1030 690 S 1710 530, 2030 610" fill="none" stroke="#D9B3A7" strokeOpacity="0.30" strokeWidth="3" strokeDasharray="14 16" strokeDashoffset={-frame * 0.65} />
        <path d="M-40 840 C 340 640, 760 940, 1160 750 S 1700 620, 2020 710" fill="none" stroke="#B8C9DA" strokeOpacity="0.26" strokeWidth="2.5" />
      </svg>
    </AbsoluteFill>
  );
}

function BrandBar({ frame }: { frame: number }) {
  return (
    <>
      <div style={{ position: 'absolute', top: 44, left: 64, display: 'flex', alignItems: 'center', gap: 16 }}>
        <div style={{ width: 54, height: 54, borderRadius: 17, overflow: 'hidden', border: '1px solid rgba(25,23,22,0.12)', boxShadow: '0 12px 30px rgba(102,73,58,0.16)' }}>
          <Img src={staticFile('logo.png')} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        </div>
        <div style={{ fontFamily: FONT, fontSize: 21, fontWeight: 800, letterSpacing: 3.2, color: C.ink }}>
          OPENROUTER <span style={{ color: C.muted, fontWeight: 600 }}>MCP MULTIMODAL</span>
        </div>
      </div>
      <div style={{
        position: 'absolute', top: 54, right: 68, padding: '10px 20px', borderRadius: 999,
        border: '1px solid rgba(47,163,123,0.30)', background: 'rgba(225,247,238,0.92)',
        color: C.mintDeep, fontFamily: MONO, fontSize: 17, letterSpacing: 1.2, fontWeight: 700,
      }}>● v6.1.1</div>
      <div style={{ position: 'absolute', left: 64, right: 64, bottom: 30, height: 4, borderRadius: 99, background: 'rgba(25,23,22,0.08)', overflow: 'hidden' }}>
        <div style={{ width: `${(frame / 1799) * 100}%`, height: '100%', background: `linear-gradient(90deg, ${C.peachDeep}, ${C.lavenderDeep}, ${C.mintDeep})` }} />
      </div>
    </>
  );
}

function Caption({ time }: { time: number }) {
  const cue = CUES.find((c) => time >= c.start - 0.06 && time <= c.end + 0.16);
  if (!cue) return null;
  const op = Math.min(
    anim(time, cue.start - 0.06, 0.16),
    1 - anim(time, cue.end - 0.04, 0.20, easeIn),
  );
  const short = cue.end - cue.start < 4.2;
  return (
    <div style={{
      position: 'absolute', left: 0, right: 0, bottom: 58, display: 'flex', justifyContent: 'center',
      padding: '0 120px', opacity: op, transform: `translateY(${(1 - op) * 10}px)`,
    }}>
      <div style={{
        maxWidth: 1580, padding: short ? '14px 30px' : '15px 32px', borderRadius: 18,
        background: 'rgba(255,255,255,0.90)', border: '1px solid rgba(25,23,22,0.09)',
        color: C.ink, fontFamily: FONT, fontSize: short ? 27 : 24, fontWeight: 600,
        textAlign: 'center', lineHeight: 1.34, boxShadow: '0 14px 40px rgba(92,64,51,0.12)',
        backdropFilter: 'blur(14px)',
      }}>{cue.text}</div>
    </div>
  );
}

function SceneWindow({ frame, start, end, children }: { frame: number; start: number; end: number; children: (f: number) => React.ReactNode }) {
  if (frame < start || frame >= end) return null;
  const f = frame - start;
  const dur = end - start;
  const opacity = Math.min(
    anim(f, 0, 14),
    1 - anim(f, dur - 14, 14, easeIn),
  );
  return (
    <AbsoluteFill style={{ opacity, transform: `translateY(${(1 - opacity) * 22}px) scale(${0.992 + opacity * 0.008})` }}>
      {children(f)}
    </AbsoluteFill>
  );
}

function Scene1({ f }: { f: number }) {
  const words = ['EVERY MODEL.', 'EVERY MODALITY.', 'ONE MCP SERVER.'];
  return (
    <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', fontFamily: FONT }}>
      <div style={{
        position: 'absolute', width: 1040, height: 1040, borderRadius: '50%', opacity: 0.82,
        background: 'radial-gradient(circle at 36% 30%, rgba(255,255,255,0.94), rgba(227,184,171,0.42) 34%, rgba(198,187,214,0.20) 58%, transparent 72%)',
        filter: 'blur(2px)', transform: `translateY(${Math.sin(f / 40) * 10}px) scale(${1 + Math.sin(f / 60) * 0.015})`,
      }} />
      <div style={{
        position: 'absolute', width: 1120, height: 1120, borderRadius: '50%',
        border: '1px solid rgba(255,255,255,0.72)',
        boxShadow: '0 0 90px rgba(255,255,255,0.55), inset 0 0 110px rgba(227,184,171,0.18)',
        opacity: 0.8, transform: `rotate(${f * 0.08}deg)`,
      }} />
      <div style={{ position: 'absolute', top: 150, opacity: anim(f, 0, 20), transform: `translateY(${(1 - anim(f, 0, 20)) * 18}px)` }}>
        <div style={{ width: 126, height: 126, borderRadius: 36, overflow: 'hidden', border: '1px solid rgba(25,23,22,0.10)', boxShadow: '0 22px 60px rgba(102,73,58,0.18)' }}>
          <Img src={staticFile('logo.png')} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        </div>
      </div>
      <div style={{ marginTop: 70, textAlign: 'center', lineHeight: 0.94, letterSpacing: -4.5 }}>
        {words.map((word, i) => {
          const st = i === 0 ? 0 : i === 1 ? 22 : 44;
          const a = anim(f, st, 18);
          return (
            <div key={word} style={{
              fontSize: 138, fontWeight: 850,
              background: i === 2
                ? `linear-gradient(100deg, ${C.peachDeep} 0%, ${C.lavenderDeep} 48%, ${C.mintDeep} 100%)`
                : `linear-gradient(100deg, ${C.ink} 10%, ${C.inkSoft} 100%)`,
              WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent',
              opacity: a, transform: `translateY(${(1 - a) * 30}px) scale(${0.96 + a * 0.04})`,
            }}>{word}</div>
          );
        })}
      </div>
      <div style={{ position: 'absolute', bottom: 210, color: C.muted, fontFamily: BODY, fontSize: 30, fontWeight: 500, opacity: anim(f, 62, 18) }}>
        A new standard for agent tools.
      </div>
      <div style={{ position: 'absolute', bottom: 158, display: 'flex', gap: 12, opacity: anim(f, 72, 18) }}>
        {['chat', 'vision', 'audio', 'video', 'speech', 'embeddings', 'rerank', 'decide'].map((x, i) => (
          <div key={x} style={{
            padding: '8px 14px', borderRadius: 999, background: 'rgba(255,255,255,0.66)',
            border: '1px solid rgba(25,23,22,0.07)', color: C.muted, fontFamily: MONO, fontSize: 14,
            transform: `translateY(${Math.sin((f - 94) / 12 + i * 0.7) * 3}px)`,
          }}>{x}</div>
        ))}
      </div>
    </AbsoluteFill>
  );
}

const FEATURES: Array<{ name: string; sub: string; icon: IconName; color: string; soft: string }> = [
  { name: 'Chat', sub: '700+ models', icon: 'chat', color: C.peachDeep, soft: C.peachSoft },
  { name: 'Vision', sub: 'images & frames', icon: 'vision', color: C.skyDeep, soft: C.skySoft },
  { name: 'Audio', sub: 'TTS · STT', icon: 'audio', color: C.butterDeep, soft: C.butterSoft },
  { name: 'Video', sub: 'analyze & generate', icon: 'video', color: C.roseDeep, soft: C.roseSoft },
  { name: 'Speech', sub: 'diarization · timestamps', icon: 'speech', color: C.lavenderDeep, soft: C.lavenderSoft },
  { name: 'Embeddings', sub: 'vectors for RAG', icon: 'embed', color: C.mintDeep, soft: C.mintSoft },
  { name: 'Rerank', sub: 'best passages', icon: 'rerank', color: C.skyDeep, soft: C.skySoft },
  { name: 'Decide', sub: 'calibrated choices', icon: 'decide', color: C.peachDeep, soft: C.peachSoft },
];

const TICKER = [
  'chat_completion', 'analyze_image', 'generate_image', 'analyze_audio', 'generate_audio',
  'speech_to_text', 'analyze_video', 'generate_video', 'get_video_status', 'embed_text',
  'rerank_documents', 'decide', 'search_models', 'get_generation', 'health_check',
];

function Scene2({ f }: { f: number }) {
  const titleA = anim(f, 0, 20);
  const lanes = ['chat', 'vision', 'audio', 'video', 'speech', 'embeddings', 'rerank', 'decisions'];
  const cmd = 'bunx @stabgan/openrouter-mcp-multimodal@6.1.1';
  const typed = cmd.slice(0, Math.min(cmd.length, Math.max(0, Math.floor((f - 28) * 0.95))));
  return (
    <AbsoluteFill style={{ padding: '150px 88px 150px', fontFamily: FONT }}>
      <div style={{ width: 1040, opacity: titleA, transform: `translateY(${(1 - titleA) * 22}px)` }}>
        <div style={{ color: C.peachDeep, fontSize: 22, fontWeight: 700, letterSpacing: 3.4 }}>ONE SERVER · EVERY CAPABILITY</div>
        <div style={{ color: C.ink, fontSize: 82, fontWeight: 850, letterSpacing: -3, lineHeight: 1.01, marginTop: 14 }}>
          Bring OpenRouter<br />into your agents.
        </div>
        <div style={{ color: C.muted, fontSize: 28, lineHeight: 1.45, marginTop: 24, maxWidth: 900 }}>
          Chat, vision, audio, video, speech, vectors and decisions — one clean MCP interface.
        </div>
      </div>
      <div style={{ position: 'absolute', left: 88, top: 510, width: 1020, display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 15 }}>
        {FEATURES.map((feature, i) => {
          const a = anim(f, 8 + i * 4, 16);
          return (
            <div key={feature.name} style={{
              padding: '17px 17px 16px', borderRadius: 20, background: feature.soft,
              border: `1px solid ${feature.color}30`, opacity: a,
              transform: `translateY(${(1 - a) * 22}px) scale(${0.96 + a * 0.04})`,
              boxShadow: '0 12px 30px rgba(92,64,51,0.08)',
            }}>
              <div style={{
                width: 44, height: 44, borderRadius: 14, background: 'rgba(255,255,255,0.72)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                border: `1px solid ${feature.color}26`,
              }}>
                <Icon name={feature.icon} color={feature.color} size={25} />
              </div>
              <div style={{ color: C.ink, fontSize: 23, fontWeight: 800, marginTop: 13 }}>{feature.name}</div>
              <div style={{ color: C.inkSoft, fontFamily: BODY, fontSize: 15, marginTop: 4 }}>{feature.sub}</div>
            </div>
          );
        })}
      </div>
      <div style={{
        position: 'absolute', right: 76, top: 190, width: 620, padding: '24px 26px', borderRadius: 26,
        background: 'linear-gradient(160deg, #211E31 0%, #171521 100%)',
        border: '1px solid rgba(25,23,22,0.18)', boxShadow: '0 24px 70px rgba(66,44,80,0.24)',
        opacity: anim(f, 8, 22), transform: `rotate(${(1 - anim(f, 8, 22)) * 1.2}deg) translateY(${(1 - anim(f, 8, 22)) * 18}px)`,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span style={{ width: 11, height: 11, borderRadius: '50%', background: C.peachDeep }} />
          <span style={{ width: 11, height: 11, borderRadius: '50%', background: C.butter }} />
          <span style={{ width: 11, height: 11, borderRadius: '50%', background: C.mint }} />
          <span style={{ color: '#AFA7C8', fontFamily: MONO, fontSize: 15, marginLeft: 8 }}>TERMINAL</span>
        </div>
        <div style={{ color: C.mint, fontFamily: MONO, fontSize: 21, marginTop: 20, lineHeight: 1.5 }}>
          $ {typed}<span style={{ opacity: f % 30 < 15 ? 1 : 0 }}>▋</span>
        </div>
        <div style={{ display: 'flex', gap: 10, marginTop: 22, flexWrap: 'wrap' }}>
          {['19 tools', '700+ models', '1 install'].map((x, i) => (
            <div key={x} style={{
              padding: '9px 13px', borderRadius: 10, background: 'rgba(255,255,255,0.09)',
              color: i === 0 ? C.peach : i === 1 ? C.sky : C.mint, fontFamily: MONO, fontSize: 15,
              opacity: anim(f, 50 + i * 5, 15),
            }}>{x}</div>
          ))}
        </div>
        <div style={{ marginTop: 26, color: '#C8C0DB', fontFamily: BODY, fontSize: 20, lineHeight: 1.45, opacity: anim(f, 68, 18) }}>
          One install. One interface. Every modality your agents need.
        </div>
      </div>
      <div style={{
        position: 'absolute', left: 88, right: 88, bottom: 150, height: 48, overflow: 'hidden',
        opacity: anim(f, 68, 20),
        maskImage: 'linear-gradient(90deg, transparent, black 10%, black 90%, transparent)',
        WebkitMaskImage: 'linear-gradient(90deg, transparent, black 10%, black 90%, transparent)',
      }}>
        <div style={{ display: 'flex', gap: 14, transform: `translateX(${-((f * 2.4) % 1500)}px)`, whiteSpace: 'nowrap' }}>
          {[...TICKER, ...TICKER].map((name, i) => (
            <div key={i} style={{
              padding: '10px 18px', borderRadius: 12, background: 'rgba(255,255,255,0.72)',
              border: '1px solid rgba(25,23,22,0.08)', color: C.muted, fontFamily: MONO, fontSize: 16,
            }}>{name}</div>
          ))}
        </div>
      </div>
      <div style={{ position: 'absolute', left: 88, bottom: 208, display: 'flex', gap: 10, opacity: anim(f, 40, 18) }}>
        {lanes.map((x, i) => (
          <span key={x} style={{
            width: 8, height: 8, borderRadius: '50%',
            background: [C.peachDeep, C.skyDeep, C.butterDeep, C.roseDeep, C.lavenderDeep, C.mintDeep, C.skyDeep, C.peachDeep][i],
          }} />
        ))}
      </div>
    </AbsoluteFill>
  );
}

function Scene3({ f }: { f: number }) {
  const cards = [
    { big: '19', label: 'SANDBOXED TOOLS', sub: 'one clean interface', color: C.peachDeep, soft: C.peachSoft, at: 0 },
    { big: '700+', label: 'MODELS', sub: 'chat · vision · audio · video', color: C.skyDeep, soft: C.skySoft, at: 30 },
    { big: '1', label: 'CLEAN INSTALL', sub: 'bunx or uvx', color: C.mintDeep, soft: C.mintSoft, at: 60 },
  ];
  return (
    <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', fontFamily: FONT }}>
      <div style={{ textAlign: 'center', opacity: anim(f, 0, 18), transform: `translateY(${(1 - anim(f, 0, 18)) * 18}px)` }}>
        <div style={{ color: C.lavenderDeep, fontSize: 22, fontWeight: 700, letterSpacing: 3.5 }}>SMALL SURFACE · HUGE RANGE</div>
        <div style={{ color: C.ink, fontSize: 64, fontWeight: 850, letterSpacing: -2.2, marginTop: 8 }}>Everything you need. Nothing you don't.</div>
      </div>
      <div style={{ display: 'flex', gap: 28, marginTop: 42 }}>
        {cards.map((card) => {
          const a = anim(f, card.at, 18);
          return (
            <div key={card.label} style={{
              width: 500, height: 480, borderRadius: 30, padding: '44px 34px',
              background: `linear-gradient(155deg, ${card.soft} 0%, rgba(255,255,255,0.92) 72%)`,
              border: `1px solid ${card.color}30`, boxShadow: '0 22px 58px rgba(92,64,51,0.11)',
              textAlign: 'center', opacity: a, transform: `translateY(${(1 - a) * 38}px) scale(${0.95 + a * 0.05})`,
            }}>
              <div style={{
                fontSize: 176, fontWeight: 850, letterSpacing: -7, lineHeight: 0.95,
                color: card.color,
              }}>{card.big}</div>
              <div style={{ marginTop: 22, color: C.ink, fontSize: 29, fontWeight: 800, letterSpacing: 2 }}>{card.label}</div>
              <div style={{ marginTop: 14, color: C.muted, fontFamily: BODY, fontSize: 20 }}>{card.sub}</div>
            </div>
          );
        })}
      </div>
      <div style={{ marginTop: 30, color: C.muted, fontFamily: MONO, fontSize: 20, opacity: anim(f, 85, 18) }}>
        $ bunx @stabgan/openrouter-mcp-multimodal
      </div>
    </AbsoluteFill>
  );
}

const SERIES = DOWNLOAD_POINTS.map((p) => ({ ...p, t: Date.parse(p.date) }));
const CHART_W = 1130;
const CHART_H = 470;
const CHART = { w: CHART_W, h: CHART_H, pl: 86, pr: 34, pt: 42, pb: 56 };
const MAX_DOWNLOADS = 70000;
const MIN_T = SERIES[0].t;
const MAX_T = SERIES[SERIES.length - 1].t;

const PLOT = SERIES.map((p) => {
  const x = CHART.pl + ((p.t - MIN_T) / (MAX_T - MIN_T)) * (CHART.w - CHART.pl - CHART.pr);
  const y = CHART.pt + (1 - p.total / MAX_DOWNLOADS) * (CHART.h - CHART.pt - CHART.pb);
  return { ...p, x, y };
});

function smoothPath(points: Array<{ x: number; y: number }>) {
  if (points.length < 2) return '';
  let d = `M ${points[0].x.toFixed(2)} ${points[0].y.toFixed(2)}`;
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[Math.max(0, i - 1)];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[Math.min(points.length - 1, i + 2)];
    const cp1x = p1.x + (p2.x - p0.x) / 6;
    const cp1y = p1.y + (p2.y - p0.y) / 6;
    const cp2x = p2.x - (p3.x - p1.x) / 6;
    const cp2y = p2.y - (p3.y - p1.y) / 6;
    d += ` C ${cp1x.toFixed(2)} ${cp1y.toFixed(2)}, ${cp2x.toFixed(2)} ${cp2y.toFixed(2)}, ${p2.x.toFixed(2)} ${p2.y.toFixed(2)}`;
  }
  return d;
}

const LINE_PATH = smoothPath(PLOT);
const AREA_PATH = `${LINE_PATH} L ${PLOT[PLOT.length - 1].x.toFixed(2)} ${CHART.h - CHART.pb} L ${PLOT[0].x.toFixed(2)} ${CHART.h - CHART.pb} Z`;
const SEGMENTS = PLOT.slice(1).map((p, i) => {
  const a = PLOT[i];
  return { a, b: p, len: Math.hypot(p.x - a.x, p.y - a.y) };
});
const TOTAL_LEN = SEGMENTS.reduce((sum, s) => sum + s.len, 0);

function pointAtProgress(progress: number) {
  let target = Math.max(0, Math.min(1, progress)) * TOTAL_LEN;
  for (const seg of SEGMENTS) {
    if (target <= seg.len) {
      const t = seg.len === 0 ? 0 : target / seg.len;
      return { x: seg.a.x + (seg.b.x - seg.a.x) * t, y: seg.a.y + (seg.b.y - seg.a.y) * t };
    }
    target -= seg.len;
  }
  return { x: PLOT[PLOT.length - 1].x, y: PLOT[PLOT.length - 1].y };
}

const X_TICKS = [
  { label: 'May', date: '2026-05-04' },
  { label: 'Jul', date: '2026-07-06' },
  { label: 'Aug', date: '2026-08-27' },
  { label: 'Oct', date: '2026-10-22' },
  { label: 'Dec', date: '2026-12-17' },
].map((tick) => {
  const t = Date.parse(tick.date);
  return {
    ...tick,
    x: CHART.pl + ((t - MIN_T) / (MAX_T - MIN_T)) * (CHART.w - CHART.pl - CHART.pr),
  };
});

function GrowthChart({ f }: { f: number }) {
  const a = anim(f, 0, 20);
  const draw = anim(f, 8, 88, easeInOut);
  const dot = pointAtProgress(draw);
  const showDot = draw > 0.015;
  return (
    <div style={{
      width: 1180, height: 610, borderRadius: 30, padding: '24px 24px 18px',
      background: C.card, border: '1px solid rgba(25,23,22,0.09)',
      boxShadow: '0 24px 68px rgba(92,64,51,0.12)', opacity: a,
      transform: `translateY(${(1 - a) * 30}px)`,
    }}>
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', padding: '0 8px' }}>
        <div>
          <div style={{ color: C.peachDeep, fontFamily: FONT, fontSize: 18, fontWeight: 700, letterSpacing: 2.6 }}>CUMULATIVE DOWNLOADS</div>
          <div style={{ color: C.ink, fontFamily: FONT, fontSize: 32, fontWeight: 800, letterSpacing: -0.8, marginTop: 4 }}>The community is showing up.</div>
        </div>
        <div style={{ display: 'flex', gap: 8, paddingTop: 2 }}>
          {MILESTONES.filter((m) => m.label !== 'Jul').map((m, i) => (
            <div key={m.date} style={{
              padding: '7px 11px', borderRadius: 10, background: i === 3 ? C.peachSoft : 'rgba(238,234,242,0.72)',
              border: `1px solid ${i === 3 ? 'rgba(179,107,88,0.26)' : 'rgba(118,105,139,0.16)'}`,
              color: i === 3 ? C.peachDeep : C.inkSoft, fontFamily: MONO, fontSize: 14, fontWeight: 600,
            }}>{m.label} · {m.value.toLocaleString('en-US')}</div>
          ))}
        </div>
      </div>
      <svg width={CHART.w} height={CHART.h} viewBox={`0 0 ${CHART.w} ${CHART.h}`} style={{ marginTop: 12 }}>
        <defs>
          <linearGradient id="downloadArea" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#B36B58" stopOpacity="0.24" />
            <stop offset="58%" stopColor="#D9B3A7" stopOpacity="0.13" />
            <stop offset="100%" stopColor="#D9B3A7" stopOpacity="0.02" />
          </linearGradient>
          <linearGradient id="downloadLine" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#B36B58" />
            <stop offset="55%" stopColor="#A26370" />
            <stop offset="100%" stopColor="#76698B" />
          </linearGradient>
          <clipPath id="chartReveal">
            <rect x={0} y={0} width={CHART.w * draw} height={CHART.h} />
          </clipPath>
        </defs>
        {[20000, 40000, 60000].map((v) => {
          const y = CHART.pt + (1 - v / MAX_DOWNLOADS) * (CHART.h - CHART.pt - CHART.pb);
          return (
            <g key={v}>
              <line x1={CHART.pl} x2={CHART.w - CHART.pr} y1={y} y2={y} stroke="rgba(25,23,22,0.08)" strokeWidth="1.5" strokeDasharray="5 8" />
              <text x={CHART.pl - 16} y={y + 5} textAnchor="end" fill={C.dim} fontFamily={MONO} fontSize="14">{v / 1000}K</text>
            </g>
          );
        })}
        <line x1={CHART.pl} x2={CHART.w - CHART.pr} y1={CHART.h - CHART.pb} y2={CHART.h - CHART.pb} stroke="rgba(25,23,22,0.16)" strokeWidth="1.5" />
        {X_TICKS.map((tick) => (
          <g key={tick.label}>
            <line x1={tick.x} x2={tick.x} y1={CHART.h - CHART.pb} y2={CHART.h - CHART.pb + 8} stroke="rgba(25,23,22,0.18)" strokeWidth="1.5" />
            <text x={tick.x} y={CHART.h - 18} textAnchor="middle" fill={C.muted} fontFamily={FONT} fontSize="16" fontWeight="600">{tick.label}</text>
          </g>
        ))}
        <g clipPath="url(#chartReveal)">
          <path d={AREA_PATH} fill="url(#downloadArea)" />
          <path d={LINE_PATH} fill="none" stroke="url(#downloadLine)" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
          {[0, 15, 24].map((idx) => (
            <circle key={idx} cx={PLOT[idx].x} cy={PLOT[idx].y} r="7" fill="#FFFDF9" stroke={C.peachDeep} strokeWidth="4" />
          ))}
        </g>
        {showDot && (
          <>
            <circle cx={dot.x} cy={dot.y} r="15" fill="#B36B58" opacity="0.16" />
            <circle cx={dot.x} cy={dot.y} r="8" fill="#FFFDF9" stroke={C.peachDeep} strokeWidth="4" />
          </>
        )}
        <text x={CHART.pl} y={CHART.pt - 10} fill={C.dim} fontFamily={MONO} fontSize="13">ALL-TIME CUMULATIVE · NPM + PYPI + DOCKER</text>
      </svg>
    </div>
  );
}

function ChannelCard({ f }: { f: number }) {
  const a = anim(f, 20, 20);
  const max = Math.max(...CHANNELS.map((c) => c.value));
  return (
    <div style={{
      width: 520, height: 280, borderRadius: 26, padding: '22px 24px',
      background: C.card, border: '1px solid rgba(25,23,22,0.09)',
      boxShadow: '0 18px 50px rgba(92,64,51,0.10)', opacity: a,
      transform: `translateY(${(1 - a) * 20}px)`,
    }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ color: C.lavenderDeep, fontFamily: FONT, fontSize: 16, fontWeight: 700, letterSpacing: 2.3 }}>BY CHANNEL</div>
        <div style={{ color: C.ink, fontFamily: MONO, fontSize: 15, fontWeight: 700 }}>66,120</div>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 17, marginTop: 18 }}>
        {CHANNELS.map((channel, i) => {
          const bar = anim(f, 28 + i * 8, 34, easeInOut);
          return (
            <div key={channel.name}>
              <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span style={{ width: 9, height: 9, borderRadius: '50%', background: channel.color }} />
                  <span style={{ color: C.ink, fontFamily: FONT, fontSize: 18, fontWeight: 700 }}>{channel.name}</span>
                </div>
                <span style={{ color: C.ink, fontFamily: MONO, fontSize: 16, fontWeight: 700 }}>{channel.value.toLocaleString('en-US')}</span>
              </div>
              <div style={{ height: 9, borderRadius: 99, background: channel.soft, marginTop: 7, overflow: 'hidden' }}>
                <div style={{ width: `${(channel.value / max) * 100 * bar}%`, height: '100%', borderRadius: 99, background: channel.color }} />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function StarCard({ f }: { f: number }) {
  const a = anim(f, 110, 24);
  const pulse = 0.5 + Math.sin(Math.max(0, f - 130) / 9) * 0.5;
  return (
    <div style={{
      width: 520, height: 312, borderRadius: 26, padding: '24px 26px',
      background: 'linear-gradient(145deg, #F0E9FF 0%, #FFF6FB 100%)',
      border: '1px solid rgba(118,105,139,0.24)',
      boxShadow: '0 20px 54px rgba(105,72,150,0.14)', opacity: a,
      transform: `translateY(${(1 - a) * 24}px) scale(${0.92 + a * 0.08 + pulse * 0.01})`,
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
        <div style={{
          width: 58, height: 58, borderRadius: 18, background: C.butterSoft,
          border: '1px solid rgba(216,155,43,0.24)', display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <Icon name="star" color={C.butterDeep} size={34} />
        </div>
        <div>
          <div style={{ color: C.ink, fontFamily: FONT, fontSize: 34, fontWeight: 850, letterSpacing: -0.8 }}>105 GitHub stars</div>
          <div style={{ color: C.muted, fontFamily: BODY, fontSize: 16, marginTop: 2 }}>and one hundred five people already starred.</div>
        </div>
      </div>
      <div style={{
        marginTop: 22, padding: '17px 20px', borderRadius: 16,
        background: 'linear-gradient(105deg, #EDE3C7 0%, #E3B8AB 100%)',
        border: '1px solid rgba(179,107,88,0.22)', display: 'flex', alignItems: 'center', gap: 12,
        boxShadow: '0 12px 30px rgba(179,107,88,0.16)',
      }}>
        <Icon name="github" color={C.ink} size={28} />
        <div style={{ color: C.ink, fontFamily: FONT, fontSize: 23, fontWeight: 800 }}>Star the repo on GitHub</div>
        <div style={{ marginLeft: 'auto', color: C.ink, fontFamily: MONO, fontSize: 18, fontWeight: 700 }}>→</div>
      </div>
      <div style={{ marginTop: 16, color: C.inkSoft, fontFamily: MONO, fontSize: 13, letterSpacing: 0.2 }}>
        github.com/stabgan/openrouter-mcp-multimodal
      </div>
    </div>
  );
}

function Scene4({ f }: { f: number }) {
  const titleA = anim(f, 0, 18);
  const count = TOTALS.downloads;
  return (
    <AbsoluteFill style={{ padding: '135px 80px 150px', fontFamily: FONT }}>
      <div style={{ opacity: titleA, transform: `translateY(${(1 - titleA) * 20}px)` }}>
        <div style={{ color: C.peachDeep, fontSize: 22, fontWeight: 700, letterSpacing: 3.4 }}>DOWNLOADS OVER TIME · MAY → DEC 2026</div>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 22, marginTop: 4 }}>
          <div style={{ color: C.ink, fontSize: 112, fontWeight: 850, letterSpacing: -5, lineHeight: 1 }}>{count.toLocaleString('en-US')}</div>
          <div style={{ color: C.ink, fontSize: 44, fontWeight: 750, letterSpacing: -1.2 }}>downloads and counting.</div>
        </div>
      </div>
      <div style={{ display: 'flex', gap: 28, marginTop: 22 }}>
        <GrowthChart f={f} />
        <div style={{ width: 520, display: 'flex', flexDirection: 'column', gap: 18 }}>
          <ChannelCard f={f} />
          <StarCard f={f} />
        </div>
      </div>
    </AbsoluteFill>
  );
}

const TERMINAL_LINES = [
  { t: '› chat_completion   « Explain quantum tunneling »', c: C.peach, at: 4 },
  { t: '  ✓ reply · 312 ms · 700+ models', c: C.mint, at: 16 },
  { t: '› analyze_image   ./screenshot.png', c: C.sky, at: 30 },
  { t: '  ✓ caption + OCR + detail', c: C.mint, at: 42 },
  { t: '› generate_video   « orbital sunrise »', c: C.lavender, at: 54 },
  { t: '  ✓ durable async job · progress 64%', c: C.mint, at: 66 },
  { t: '› get_generation   gen_01J…', c: C.butter, at: 78 },
  { t: '  ✓ cost $0.0042 · tokens 1,284', c: C.mint, at: 90 },
];

function Scene5({ f }: { f: number }) {
  const titleA = anim(f, 0, 18);
  const cards = [
    { name: 'CHAT', sub: '700+ models', color: C.peachDeep, soft: C.peachSoft, icon: 'chat' as IconName, at: 6 },
    { name: 'VISION', sub: 'images + frames', color: C.skyDeep, soft: C.skySoft, icon: 'vision' as IconName, at: 22 },
    { name: 'VIDEO', sub: 'analyze + generate', color: C.roseDeep, soft: C.roseSoft, icon: 'video' as IconName, at: 38 },
    { name: 'JOBS', sub: 'durable async + cost', color: C.lavenderDeep, soft: C.lavenderSoft, icon: 'spark' as IconName, at: 54 },
  ];
  return (
    <AbsoluteFill style={{ padding: '145px 88px 150px', fontFamily: FONT }}>
      <div style={{ opacity: titleA, transform: `translateY(${(1 - titleA) * 18}px)` }}>
        <div style={{ color: C.lavenderDeep, fontSize: 22, fontWeight: 700, letterSpacing: 3.4 }}>FROM PROMPT TO RESULT</div>
        <div style={{ color: C.ink, fontSize: 74, fontWeight: 850, letterSpacing: -2.4, marginTop: 10 }}>One interface. Every modality.</div>
      </div>
      <div style={{ display: 'flex', gap: 30, marginTop: 34 }}>
        <div style={{
          width: 1030, height: 610, borderRadius: 28, background: 'linear-gradient(160deg, #211E31 0%, #171521 100%)',
          border: '1px solid rgba(25,23,22,0.18)', boxShadow: '0 24px 68px rgba(66,44,80,0.24)',
          overflow: 'hidden', opacity: anim(f, 0, 22), transform: `translateY(${(1 - anim(f, 0, 22)) * 24}px)`,
          fontFamily: MONO,
        }}>
          <div style={{ height: 58, display: 'flex', alignItems: 'center', gap: 10, padding: '0 24px', background: 'rgba(255,255,255,0.05)', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
            <span style={{ width: 12, height: 12, borderRadius: '50%', background: C.peachDeep }} />
            <span style={{ width: 12, height: 12, borderRadius: '50%', background: C.butter }} />
            <span style={{ width: 12, height: 12, borderRadius: '50%', background: C.mint }} />
            <span style={{ marginLeft: 12, color: '#B9B0D0', fontSize: 16 }}>openrouter-multimodal — MCP client</span>
          </div>
          <div style={{ padding: '24px 30px', display: 'flex', flexDirection: 'column', gap: 13 }}>
            {TERMINAL_LINES.map((line, i) => {
              const a = anim(f, line.at, 12);
              return (
                <div key={i} style={{ opacity: a, transform: `translateX(${(1 - a) * 14}px)`, color: line.c, fontSize: 20, lineHeight: 1.35 }}>
                  {line.t}
                </div>
              );
            })}
          </div>
        </div>
        <div style={{ width: 660, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 17 }}>
          {cards.map((card) => {
            const a = anim(f, card.at, 18);
            return (
              <div key={card.name} style={{
                height: 292, borderRadius: 26, padding: '24px 22px', background: card.soft,
                border: `1px solid ${card.color}30`, boxShadow: '0 16px 42px rgba(92,64,51,0.09)',
                opacity: a, transform: `translateY(${(1 - a) * 24}px) scale(${0.96 + a * 0.04})`,
              }}>
                <div style={{
                  width: 52, height: 52, borderRadius: 17, background: 'rgba(255,255,255,0.74)',
                  border: `1px solid ${card.color}26`, display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <Icon name={card.icon} color={card.color} size={29} />
                </div>
                <div style={{ color: C.ink, fontSize: 27, fontWeight: 800, letterSpacing: 1.2, marginTop: 20 }}>{card.name}</div>
                <div style={{ color: C.inkSoft, fontFamily: BODY, fontSize: 16, marginTop: 6 }}>{card.sub}</div>
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
}

function Scene6({ f }: { f: number }) {
  const titleA = anim(f, 0, 20);
  const bar1 = anim(f, 20, 28, easeInOut);
  const bar2 = anim(f, 42, 28, easeInOut);
  const stats = [
    { big: '0', label: 'runtime deps', color: C.mintDeep, soft: C.mintSoft, at: 28 },
    { big: '56 KB', label: 'entry point', color: C.lavenderDeep, soft: C.lavenderSoft, at: 88 },
    { big: '2.8×', label: 'faster startup', color: C.skyDeep, soft: C.skySoft, at: 68 },
    { big: '159', label: 'tests', color: C.butterDeep, soft: C.butterSoft, at: 110 },
  ];
  return (
    <AbsoluteFill style={{ padding: '150px 100px 150px', fontFamily: FONT }}>
      <div style={{ opacity: titleA }}>
        <div style={{ color: C.mintDeep, fontSize: 22, fontWeight: 700, letterSpacing: 3.4 }}>BUILT FOR SPEED</div>
        <div style={{ color: C.ink, fontSize: 78, fontWeight: 850, letterSpacing: -2.8, marginTop: 10 }}>Born lean. Built on Bun.</div>
      </div>
      <div style={{ display: 'flex', gap: 54, marginTop: 42, alignItems: 'stretch' }}>
        <div style={{ width: 790, opacity: anim(f, 0, 22), transform: `translateY(${(1 - anim(f, 0, 22)) * 24}px)` }}>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 16 }}>
            <div style={{ fontSize: 224, fontWeight: 850, letterSpacing: -9, lineHeight: 0.9, color: C.ink }}>~17</div>
            <div style={{ fontSize: 68, fontWeight: 800, color: C.mintDeep }}>ms</div>
          </div>
          <div style={{ color: C.muted, fontFamily: BODY, fontSize: 27, marginTop: 4 }}>initialize + tools/list · median startup</div>
          <div style={{ marginTop: 38, display: 'flex', flexDirection: 'column', gap: 20 }}>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: C.muted, fontSize: 18, marginBottom: 7 }}><span>Before</span><span>47 ms</span></div>
              <div style={{ height: 32, background: '#F1E8DF', borderRadius: 12, overflow: 'hidden' }}>
                <div style={{ width: `${bar1 * 100}%`, height: '100%', background: 'linear-gradient(90deg, #D8CEC4, #BFB3A8)', borderRadius: 12 }} />
              </div>
            </div>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: C.ink, fontSize: 18, fontWeight: 700, marginBottom: 7 }}><span>Now</span><span>~17 ms</span></div>
              <div style={{ height: 32, background: '#E7F4EF', borderRadius: 12, overflow: 'hidden' }}>
                <div style={{ width: `${bar2 * 38}%`, height: '100%', background: `linear-gradient(90deg, ${C.mintDeep}, ${C.skyDeep})`, borderRadius: 12 }} />
              </div>
            </div>
          </div>
        </div>
        <div style={{ flex: 1, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18 }}>
          {stats.map((stat) => {
            const a = anim(f, stat.at, 18);
            return (
              <div key={stat.label} style={{
                minHeight: 232, borderRadius: 28, background: stat.soft,
                border: `1px solid ${stat.color}30`, padding: '28px 26px',
                opacity: a, transform: `translateY(${(1 - a) * 22}px) scale(${0.97 + a * 0.03})`,
                boxShadow: '0 14px 38px rgba(92,64,51,0.08)',
              }}>
                <div style={{ fontSize: 64, fontWeight: 850, letterSpacing: -2, color: stat.color }}>{stat.big}</div>
                <div style={{ marginTop: 14, color: C.ink, fontSize: 24, fontWeight: 750 }}>{stat.label}</div>
                <div style={{ marginTop: 12, width: 44, height: 6, borderRadius: 6, background: stat.color, opacity: 0.7 }} />
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
}

function Scene7({ f }: { f: number }) {
  const titleA = anim(f, 0, 20);
  const rows = [
    { title: 'Sandboxed files', sub: 'reads, writes and secret names guarded', color: C.peachDeep, soft: C.peachSoft, at: 8 },
    { title: 'SSRF-guarded media', sub: 'pinned DNS, private ranges, redirect checks', color: C.skyDeep, soft: C.skySoft, at: 34 },
    { title: 'Strict spend budgets', sub: 'serialized paid calls, pending video guard', color: C.mintDeep, soft: C.mintSoft, at: 60 },
    { title: 'Safe retries', sub: 'ambiguous paid POSTs are never replayed', color: C.butterDeep, soft: C.butterSoft, at: 86 },
    { title: 'Durable async jobs', sub: 'leases, caps, stale-owner recovery', color: C.lavenderDeep, soft: C.lavenderSoft, at: 112 },
  ];
  const shield = anim(f, 0, 26, easeInOut);
  return (
    <AbsoluteFill style={{ padding: '150px 100px 150px', fontFamily: FONT }}>
      <div style={{ display: 'flex', gap: 88, alignItems: 'center', height: '100%' }}>
        <div style={{ width: 560, opacity: anim(f, 0, 20), transform: `translateY(${(1 - anim(f, 0, 20)) * 24}px)` }}>
          <div style={{ color: C.lavenderDeep, fontSize: 22, fontWeight: 700, letterSpacing: 3.4 }}>SECURE BY DESIGN</div>
          <div style={{ color: C.ink, fontSize: 82, fontWeight: 850, letterSpacing: -2.8, lineHeight: 1.02, marginTop: 12 }}>Trust is<br />a feature.</div>
          <div style={{ marginTop: 36, width: 330, height: 330, position: 'relative' }}>
            <div style={{
              position: 'absolute', inset: 20, borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(191,210,193,0.36), rgba(198,187,214,0.12) 62%, transparent 70%)',
            }} />
            <svg width="330" height="330" viewBox="0 0 330 330">
              <defs>
                <linearGradient id="shieldGrad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#5F7B95" />
                  <stop offset="50%" stopColor="#76698B" />
                  <stop offset="100%" stopColor="#637E66" />
                </linearGradient>
              </defs>
              <path d="M165 24 L272 68 V160 C272 230 222 281 165 306 C108 281 58 230 58 160 V68 Z" fill="rgba(255,255,255,0.62)" stroke="url(#shieldGrad)" strokeWidth="8" />
              <path d="M112 160 L149 198 L222 117" fill="none" stroke={C.mintDeep} strokeWidth="18" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="260" strokeDashoffset={260 - shield * 260} />
            </svg>
          </div>
        </div>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 16 }}>
          {rows.map((row) => {
            const a = anim(f, row.at, 16);
            return (
              <div key={row.title} style={{
                display: 'flex', alignItems: 'center', gap: 20, padding: '18px 24px', borderRadius: 22,
                background: row.soft, border: `1px solid ${row.color}30`,
                opacity: a, transform: `translateX(${(1 - a) * 26}px)`,
                boxShadow: '0 10px 28px rgba(92,64,51,0.07)',
              }}>
                <div style={{
                  width: 42, height: 42, borderRadius: 14, background: 'rgba(255,255,255,0.74)',
                  border: `1px solid ${row.color}38`, display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <Icon name="check" color={row.color} size={23} />
                </div>
                <div>
                  <div style={{ color: C.ink, fontSize: 28, fontWeight: 800 }}>{row.title}</div>
                  <div style={{ color: C.inkSoft, fontFamily: BODY, fontSize: 17, marginTop: 3 }}>{row.sub}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
}

function Scene8({ f }: { f: number }) {
  const titleA = anim(f, 0, 20);
  const channels = [
    { name: 'npm', id: '@stabgan/openrouter-mcp-multimodal', color: C.peachDeep, soft: C.peachSoft, at: 22 },
    { name: 'PyPI', id: 'mcp-server-openrouter-multimodal', color: C.skyDeep, soft: C.skySoft, at: 44 },
    { name: 'Docker Hub', id: 'stabgan/openrouter-mcp-multimodal', color: C.mintDeep, soft: C.mintSoft, at: 66 },
    { name: 'GHCR', id: 'ghcr.io/stabgan/openrouter-mcp-multimodal', color: C.lavenderDeep, soft: C.lavenderSoft, at: 88 },
  ];
  return (
    <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', fontFamily: FONT }}>
      <div style={{ textAlign: 'center', opacity: titleA, transform: `translateY(${(1 - titleA) * 22}px)` }}>
        <div style={{ color: C.mintDeep, fontSize: 24, fontWeight: 750, letterSpacing: 3.6 }}>● AVAILABLE NOW</div>
        <div style={{
          fontSize: 202, fontWeight: 850, letterSpacing: -8, lineHeight: 0.94, marginTop: 8,
          background: `linear-gradient(105deg, ${C.ink} 4%, ${C.peachDeep} 42%, ${C.lavenderDeep} 70%, ${C.mintDeep} 96%)`,
          WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent',
        }}>v6.1.1</div>
        <div style={{ color: C.muted, fontFamily: BODY, fontSize: 27, marginTop: 4 }}>Security, budgets and reliability hardening — shipped everywhere.</div>
      </div>
      <div style={{ display: 'flex', gap: 18, marginTop: 46 }}>
        {channels.map((channel) => {
          const a = anim(f, channel.at, 18);
          return (
            <div key={channel.name} style={{
              width: 400, padding: '22px 22px 21px', borderRadius: 24, background: channel.soft,
              border: `1px solid ${channel.color}30`, opacity: a,
              transform: `translateY(${(1 - a) * 26}px) scale(${0.97 + a * 0.03})`,
              boxShadow: '0 14px 38px rgba(92,64,51,0.08)',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <span style={{ width: 10, height: 10, borderRadius: '50%', background: channel.color }} />
                <span style={{ color: C.ink, fontSize: 25, fontWeight: 800 }}>{channel.name}</span>
              </div>
              <div style={{ color: C.inkSoft, fontFamily: MONO, fontSize: 13.5, marginTop: 13, lineHeight: 1.45 }}>{channel.id}</div>
            </div>
          );
        })}
      </div>
      <div style={{ marginTop: 32, color: C.muted, fontFamily: FONT, fontSize: 21, opacity: anim(f, 112, 18) }}>
        Provenance, attestations and signed images included.
      </div>
    </AbsoluteFill>
  );
}

function Scene9({ f }: { f: number }) {
  const a = anim(f, 0, 22);
  const cmd = 'bunx @stabgan/openrouter-mcp-multimodal@6.1.1';
  const typed = cmd.slice(0, Math.min(cmd.length, Math.max(0, Math.floor((f - 30) * 1.65))));
  const starA = anim(f, 72, 20);
  const pulse = 0.5 + Math.sin(Math.max(0, f - 90) / 10) * 0.5;
  return (
    <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', fontFamily: FONT }}>
      <div style={{
        position: 'absolute', width: 1080, height: 1080, borderRadius: '50%', opacity: 0.78,
        background: 'radial-gradient(circle at 38% 32%, rgba(255,255,255,0.94), rgba(198,187,214,0.34) 36%, rgba(191,210,193,0.18) 60%, transparent 72%)',
        filter: 'blur(2px)', transform: `scale(${1 + Math.sin(f / 55) * 0.02}) rotate(${f * 0.06}deg)`,
      }} />
      <div style={{ textAlign: 'center', opacity: a, transform: `translateY(${(1 - a) * 22}px) scale(${0.96 + a * 0.04})` }}>
        <div style={{ width: 128, height: 128, margin: '0 auto 24px', borderRadius: 36, overflow: 'hidden', border: '1px solid rgba(25,23,22,0.10)', boxShadow: '0 20px 56px rgba(102,73,58,0.18)' }}>
          <Img src={staticFile('logo.png')} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        </div>
        <div style={{ fontSize: 82, fontWeight: 850, letterSpacing: -3.2, color: C.ink, lineHeight: 0.98 }}>
          OpenRouter MCP Multimodal
        </div>
        <div style={{
          fontSize: 40, fontWeight: 750, letterSpacing: -1, marginTop: 22,
          background: `linear-gradient(100deg, ${C.peachDeep}, ${C.lavenderDeep}, ${C.mintDeep})`,
          WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent',
        }}>
          All your models. Every modality. One server.
        </div>
        <div style={{
          margin: '34px auto 0', width: 1060, padding: '18px 26px', borderRadius: 17,
          background: 'linear-gradient(160deg, #211E31 0%, #171521 100%)',
          border: '1px solid rgba(25,23,22,0.18)', fontFamily: MONO, fontSize: 23, color: C.mint, textAlign: 'left',
          boxShadow: '0 18px 48px rgba(66,44,80,0.20)',
        }}>
          $ {typed || ' '}<span style={{ opacity: f % 20 < 10 ? 1 : 0 }}>▋</span>
        </div>
        <div style={{
          margin: '24px auto 0', width: 760, padding: '17px 22px', borderRadius: 18,
          background: 'linear-gradient(105deg, #EDE3C7 0%, #E3B8AB 100%)',
          border: '1px solid rgba(179,107,88,0.22)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 14,
          opacity: starA, transform: `translateY(${(1 - starA) * 18}px) scale(${0.94 + starA * 0.06 + pulse * 0.012})`,
          boxShadow: '0 14px 34px rgba(179,107,88,0.18)',
        }}>
          <Icon name="github" color={C.ink} size={30} />
          <div style={{ color: C.ink, fontFamily: FONT, fontSize: 26, fontWeight: 850 }}>Star on GitHub</div>
          <div style={{ padding: '7px 13px', borderRadius: 999, background: 'rgba(255,255,255,0.55)', color: C.ink, fontFamily: MONO, fontSize: 16, fontWeight: 700 }}>★ 105</div>
        </div>
        <div style={{ marginTop: 20, color: C.muted, fontFamily: MONO, fontSize: 13, opacity: anim(f, 92, 18) }}>
          github.com/stabgan/openrouter-mcp-multimodal
        </div>
        <div style={{ marginTop: 14, color: C.dim, fontFamily: BODY, fontSize: 15, opacity: anim(f, 110, 18) }}>
          Narrated by Caramel-2 · female voice
        </div>
      </div>
    </AbsoluteFill>
  );
}

export const Demo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const time = frame / fps;

  return (
    <AbsoluteFill style={{ background: C.bg, color: C.ink }}>
      <Backdrop frame={frame} />
      <BrandBar frame={frame} />
      <SceneWindow frame={frame} start={0} end={105}>{(f) => <Scene1 f={f} />}</SceneWindow>
      <SceneWindow frame={frame} start={105} end={360}>{(f) => <Scene2 f={f} />}</SceneWindow>
      <SceneWindow frame={frame} start={360} end={492}>{(f) => <Scene3 f={f} />}</SceneWindow>
      <SceneWindow frame={frame} start={492} end={779}>{(f) => <Scene4 f={f} />}</SceneWindow>
      <SceneWindow frame={frame} start={779} end={962}>{(f) => <Scene5 f={f} />}</SceneWindow>
      <SceneWindow frame={frame} start={962} end={1175}>{(f) => <Scene6 f={f} />}</SceneWindow>
      <SceneWindow frame={frame} start={1175} end={1400}>{(f) => <Scene7 f={f} />}</SceneWindow>
      <SceneWindow frame={frame} start={1400} end={1580}>{(f) => <Scene8 f={f} />}</SceneWindow>
      <SceneWindow frame={frame} start={1580} end={1800}>{(f) => <Scene9 f={f} />}</SceneWindow>
      <Caption time={time} />
    </AbsoluteFill>
  );
};
