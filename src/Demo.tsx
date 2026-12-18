import React from 'react';
import {
  AbsoluteFill,
  Easing,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { CUES } from './cues';
import { CHANNELS, DOWNLOAD_POINTS, TOTALS } from './metrics';
import { SCENES, TOTAL_FRAMES } from './timing';

const C = {
  bg: '#F8F2F7',
  bg2: '#F2ECF7',
  bg3: '#EFF6F8',
  ink: '#2B2145',
  inkSoft: '#5A5178',
  muted: '#5A5178',
  dim: '#6E6588',
  line: '#E6DDEF',
  card: 'rgba(255,255,255,0.88)',
  cardStrong: '#FFFFFF',
  peach: '#FFDDD2',
  peachDeep: '#BF3D1A',
  peachSoft: '#FFDDD2',
  sky: '#DAF2FC',
  skyDeep: '#0E729F',
  skySoft: '#DAF2FC',
  mint: '#D9F5E8',
  mintDeep: '#0C7A5B',
  mintSoft: '#D9F5E8',
  lavender: '#EBE0FF',
  lavenderDeep: '#6E3DCE',
  lavenderSoft: '#EBE0FF',
  butter: '#FFEFC9',
  butterDeep: '#9E5E05',
  butterSoft: '#FFEFC9',
  rose: '#FFDDEC',
  roseDeep: '#B83276',
  roseSoft: '#FFDDEC',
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

function cueStart(sceneId: string, prefix: string, fallback: number) {
  const sceneStart = SCENES.find((s) => s.id === sceneId)?.startFrame ?? 0;
  const cue = CUES.find((c) => c.text.startsWith(prefix));
  return cue ? Math.max(0, cue.startFrame - sceneStart) : fallback;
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
    <path d="M4 12.5l5 5L20 6.5" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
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
  const float = Math.sin(frame / 55) * 10;
  return (
    <AbsoluteFill style={{ background: `linear-gradient(145deg, ${C.bg} 0%, ${C.bg2} 48%, ${C.bg3} 100%)`, overflow: 'hidden' }}>
      <div style={{
        position: 'absolute', inset: 0,
        background: `radial-gradient(ellipse 1000px 720px at 8% 0%, rgba(255,221,210,0.78), transparent 68%),
          radial-gradient(ellipse 900px 660px at 96% 8%, rgba(227,231,255,0.72), transparent 66%),
          radial-gradient(ellipse 850px 600px at 78% 100%, rgba(255,239,201,0.68), transparent 68%),
          radial-gradient(ellipse 780px 560px at 8% 95%, rgba(235,224,255,0.66), transparent 70%)`,
      }} />
      <div style={{
        position: 'absolute', width: 760, height: 760, right: -340, top: -470, borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(227,231,255,0.72) 0%, rgba(235,224,255,0.34) 46%, transparent 70%)',
        transform: `translateY(${float}px) rotate(${frame * 0.08}deg)`,
      }} />
      <div style={{
        position: 'absolute', width: 680, height: 680, left: -300, bottom: -420, borderRadius: 210,
        background: 'linear-gradient(145deg, rgba(217,245,232,0.50), rgba(255,239,201,0.26))',
        transform: `rotate(${-18 + frame * 0.035}deg)`,
      }} />
    </AbsoluteFill>
  );
}

function BrandBar({ frame }: { frame: number }) {
  return (
    <>
      <div style={{ position: 'absolute', top: 44, left: 64, display: 'flex', alignItems: 'center', gap: 16 }}>
        <div style={{ width: 54, height: 54, borderRadius: 17, overflow: 'hidden', border: '1px solid #E6DDEF', boxShadow: '0 12px 30px rgba(43,33,69,0.14)' }}>
          <Img src={staticFile('logo.png')} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        </div>
        <div style={{ fontFamily: FONT, fontSize: 21, fontWeight: 800, letterSpacing: 3.2, color: C.ink }}>
          OPENROUTER <span style={{ color: C.muted, fontWeight: 600 }}>MCP MULTIMODAL</span>
        </div>
      </div>
      <div style={{
        position: 'absolute', top: 54, right: 68, padding: '10px 20px', borderRadius: 999,
        border: '1px solid #B7EAD7', background: C.mintSoft,
        color: C.mintDeep, fontFamily: MONO, fontSize: 17, letterSpacing: 1.2, fontWeight: 700,
      }}>● v6.1.1</div>
      <div style={{ position: 'absolute', left: 64, right: 64, bottom: 30, height: 4, borderRadius: 99, background: '#E6DDEF', overflow: 'hidden' }}>
        <div style={{ width: `${(frame / (TOTAL_FRAMES - 1)) * 100}%`, height: '100%', background: `linear-gradient(90deg, ${C.peachDeep}, ${C.lavenderDeep}, ${C.mintDeep})` }} />
      </div>
    </>
  );
}

function Caption({ frame, show }: { frame: number; show: boolean }) {
  if (!show) return null;
  const cue = CUES.find((c) => frame >= c.startFrame && frame < c.endFrame);
  if (!cue) return null;
  const op = Math.min(anim(frame, cue.startFrame, 4), 1 - anim(frame, cue.endFrame - 4, 4, easeIn));
  return (
    <div style={{
      position: 'absolute', left: 0, right: 0, bottom: 58, display: 'flex', justifyContent: 'center',
      padding: '0 120px', opacity: op, transform: `translateY(${(1 - op) * 8}px)`,
    }}>
      <div style={{
        maxWidth: 1700, padding: '14px 30px', borderRadius: 18,
        background: 'rgba(255,255,255,0.94)', border: '1px solid #E6DDEF',
        color: C.ink, fontFamily: FONT, fontSize: 27, fontWeight: 600,
        textAlign: 'center', lineHeight: 1.32, boxShadow: '0 14px 38px rgba(43,33,69,0.12)',
        whiteSpace: 'nowrap',
      }}>{cue.text}</div>
    </div>
  );
}

function SceneWindow({ frame, start, end, children }: { frame: number; start: number; end: number; children: (f: number) => React.ReactNode }) {
  if (frame < start || frame >= end) return null;
  const f = frame - start;
  const dur = end - start;
  const opacity = Math.min(anim(f, 0, 12), 1 - anim(f, Math.max(0, dur - 12), 12, easeIn));
  return (
    <AbsoluteFill style={{ opacity, transform: `translateY(${(1 - opacity) * 16}px)` }}>
      {children(f)}
    </AbsoluteFill>
  );
}

const HOOK_PILLS: Array<{ label: string; icon: IconName; color: string; soft: string }> = [
  { label: 'Chat', icon: 'chat', color: C.peachDeep, soft: C.peachSoft },
  { label: 'Vision', icon: 'vision', color: C.skyDeep, soft: C.skySoft },
  { label: 'Audio', icon: 'audio', color: C.butterDeep, soft: C.butterSoft },
  { label: 'Video', icon: 'video', color: C.roseDeep, soft: C.roseSoft },
  { label: 'Speech', icon: 'speech', color: C.lavenderDeep, soft: C.lavenderSoft },
];

function HookScene({ f }: { f: number }) {
  const fiveStart = cueStart('hook', 'Five servers', 96);
  const nowStart = cueStart('hook', 'Now, one', 161);
  const collapse = anim(f, fiveStart, 34, easeInOut);
  const hubA = anim(f, Math.max(0, nowStart - 24), 22);
  const nowA = anim(f, Math.max(0, nowStart - 4), 14);
  const tagA = anim(f, nowStart + 8, 12);
  return (
    <AbsoluteFill style={{ fontFamily: FONT }}>
      <div style={{ position: 'absolute', top: 150, left: 0, right: 0, textAlign: 'center', opacity: anim(f, 0, 18) }}>
        <div style={{ color: C.peachDeep, fontSize: 22, fontWeight: 750, letterSpacing: 3.2 }}>THE OLD WAY · 5 SERVERS + 5 API KEYS</div>
        <div style={{ color: C.ink, fontSize: 72, fontWeight: 850, letterSpacing: -2.4, marginTop: 8 }}>Five moving parts. One agent.</div>
      </div>
      {HOOK_PILLS.map((pill, i) => {
        const left = 224 + i * 298;
        const top = 288;
        const enter = anim(f, i * 4, 14);
        return (
          <div key={pill.label} style={{
            position: 'absolute', left, top, width: 280, height: 136, borderRadius: 24,
            background: pill.soft, border: `1px solid ${pill.color}33`,
            boxShadow: '0 14px 34px rgba(43,33,69,0.10)', padding: '17px 18px',
            opacity: enter * (1 - collapse * 0.92),
            transform: `translate(${(960 - (left + 140)) * collapse}px, ${(480 - (top + 68)) * collapse}px) scale(${1 - collapse * 0.62})`,
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{ width: 42, height: 42, borderRadius: 13, background: 'rgba(255,255,255,0.72)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Icon name={pill.icon} color={pill.color} size={24} />
              </div>
              <div>
                <div style={{ color: C.ink, fontSize: 25, fontWeight: 800 }}>{pill.label}</div>
                <div style={{ color: C.inkSoft, fontSize: 18, marginTop: 1 }}>MCP server</div>
              </div>
            </div>
            <div style={{ marginTop: 13, display: 'flex', alignItems: 'center', gap: 8, color: C.inkSoft, fontFamily: MONO, fontSize: 16 }}>
              <span style={{ width: 8, height: 8, borderRadius: '50%', background: pill.color }} />
              API key · config · schema
            </div>
          </div>
        );
      })}
      <div style={{
        position: 'absolute', left: 480, top: 442, width: 960, height: 168, borderRadius: 32,
        background: C.cardStrong, border: '1px solid #E6DDEF', boxShadow: '0 22px 56px rgba(43,33,69,0.14)',
        opacity: hubA, transform: `translateY(${(1 - hubA) * 20}px) scale(${0.92 + hubA * 0.08})`,
        display: 'flex', alignItems: 'center', gap: 24, padding: '0 34px',
      }}>
        <div style={{ width: 96, height: 96, borderRadius: 28, overflow: 'hidden', border: '1px solid #E6DDEF' }}>
          <Img src={staticFile('logo.png')} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        </div>
        <div>
          <div style={{ color: C.ink, fontSize: 38, fontWeight: 850, letterSpacing: -1.2 }}>OpenRouter MCP Multimodal</div>
          <div style={{ color: C.inkSoft, fontFamily: BODY, fontSize: 24, marginTop: 4 }}>one server · one API key · every modality</div>
        </div>
      </div>
      <div style={{ position: 'absolute', top: 632, left: 0, right: 0, textAlign: 'center', opacity: nowA, transform: `translateY(${(1 - nowA) * 18}px)` }}>
        <div style={{ color: C.ink, fontSize: 104, fontWeight: 850, letterSpacing: -4 }}>Now, one.</div>
      </div>
      <div style={{ position: 'absolute', top: 766, left: 0, right: 0, textAlign: 'center', opacity: tagA }}>
        <div style={{
          fontSize: 42, fontWeight: 750, letterSpacing: -1,
          background: `linear-gradient(100deg, ${C.peachDeep}, ${C.roseDeep}, ${C.lavenderDeep})`,
          WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent',
        }}>
          Every model. Every modality. One MCP server.
        </div>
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

const MCP_LINES = [
  '{',
  '  "mcpServers": {',
  '    "openrouter": {',
  '      "command": "bunx",',
  '      "args": ["@stabgan/openrouter-mcp-multimodal"],',
  '      "env": {"OPENROUTER_API_KEY": "${OPENROUTER_API_KEY}"}',
  '    }',
  '  }',
  '}',
];

function JsonLine({ text }: { text: string }) {
  const parts = text.split(/(".*?")/g);
  return (
    <div style={{ color: C.muted, whiteSpace: 'pre' }}>
      {parts.map((part, i) => {
        if (!part.startsWith('"')) return <span key={i}>{part}</span>;
        const key = parts[i + 1]?.trimStart().startsWith(':');
        return <span key={i} style={{ color: key ? C.skyDeep : C.mintDeep }}>{part}</span>;
      })}
    </div>
  );
}

function CapabilitiesScene({ f }: { f: number }) {
  const titleA = anim(f, 0, 18);
  const introStart = cueStart('capabilities', 'OpenRouter', 5);
  const chipsStart = cueStart('capabilities', 'All sandboxed', 56);
  const modalitiesStart = cueStart('capabilities', 'Chat, vision', 142);
  const configStart = cueStart('capabilities', 'One config', 313);
  const mcpA = anim(f, introStart, 20);
  const configA = anim(f, configStart, 20);
  return (
    <AbsoluteFill style={{ padding: '142px 80px 160px', fontFamily: FONT }}>
      <div style={{ opacity: titleA, transform: `translateY(${(1 - titleA) * 18}px)` }}>
        <div style={{ color: C.peachDeep, fontSize: 22, fontWeight: 750, letterSpacing: 3.2 }}>CAPABILITIES + CONFIG</div>
        <div style={{ color: C.ink, fontSize: 66, fontWeight: 850, letterSpacing: -2.2, marginTop: 8 }}>One server. Every capability.</div>
      </div>
      <div style={{ position: 'absolute', left: 80, top: 310, width: 1000, display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14 }}>
        {FEATURES.map((feature, i) => {
          const a = anim(f, modalitiesStart + i * 3, 14);
          return (
            <div key={feature.name} style={{
              height: 150, padding: '14px 15px', borderRadius: 20, background: feature.soft,
              border: `1px solid ${feature.color}30`, opacity: a,
              transform: `translateY(${(1 - a) * 16}px)`,
            }}>
              <div style={{ width: 38, height: 38, borderRadius: 12, background: 'rgba(255,255,255,0.78)', display: 'flex', alignItems: 'center', justifyContent: 'center', border: `1px solid ${feature.color}26` }}>
                <Icon name={feature.icon} color={feature.color} size={22} />
              </div>
              <div style={{ color: C.ink, fontSize: 26, fontWeight: 800, marginTop: 8 }}>{feature.name}</div>
              <div style={{ color: C.inkSoft, fontFamily: FONT, fontSize: 20, marginTop: 2 }}>{feature.sub}</div>
            </div>
          );
        })}
      </div>
      <div style={{
        position: 'absolute', left: 80, top: 650, display: 'flex', gap: 12,
        opacity: anim(f, chipsStart, 18),
      }}>
        {['19 sandboxed tools', '700+ models', '1 install'].map((x, i) => (
          <div key={x} style={{
            padding: '12px 18px', borderRadius: 999, background: i === 0 ? C.peachSoft : i === 1 ? C.skySoft : C.mintSoft,
            border: `1px solid ${i === 0 ? C.peachDeep : i === 1 ? C.skyDeep : C.mintDeep}30`,
            color: i === 0 ? C.peachDeep : i === 1 ? C.skyDeep : C.mintDeep,
            fontFamily: FONT, fontSize: 22, fontWeight: 750,
          }}>{x}</div>
        ))}
      </div>
      <div style={{
        position: 'absolute', right: 80, top: 310, width: 680, height: 138, borderRadius: 26,
        background: 'linear-gradient(160deg, #FCF9FF 0%, #F2ECF7 100%)',
        border: '1px solid #E6DDEF', boxShadow: '0 20px 50px rgba(110,61,206,0.14)',
        opacity: mcpA, transform: `translateY(${(1 - mcpA) * 18}px)`,
        fontFamily: MONO,
      }}>
        <div style={{ height: 48, display: 'flex', alignItems: 'center', gap: 9, padding: '0 20px', background: '#FFFFFF', borderBottom: '1px solid #E6DDEF', borderRadius: '26px 26px 0 0' }}>
          <span style={{ width: 10, height: 10, borderRadius: '50%', background: C.peachDeep }} />
          <span style={{ width: 10, height: 10, borderRadius: '50%', background: C.butterDeep }} />
          <span style={{ width: 10, height: 10, borderRadius: '50%', background: C.mintDeep }} />
          <span style={{ marginLeft: 10, color: C.muted, fontSize: 16 }}>TERMINAL</span>
        </div>
        <div style={{ padding: '28px 22px 0', color: C.ink, fontSize: 19, whiteSpace: 'nowrap' }}>
          $ bunx @stabgan/openrouter-mcp-multimodal
        </div>
      </div>
      <div style={{
        position: 'absolute', right: 80, top: 468, width: 680, height: 360, borderRadius: 26,
        background: C.cardStrong, border: '1px solid #E6DDEF', boxShadow: '0 20px 50px rgba(43,33,69,0.10)',
        opacity: configA, transform: `translateY(${(1 - configA) * 20}px)`, overflow: 'hidden',
      }}>
        <div style={{ height: 48, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 22px', background: '#F2ECF7', borderBottom: '1px solid #E6DDEF' }}>
          <span style={{ color: C.ink, fontFamily: MONO, fontSize: 18, fontWeight: 700 }}>mcp.json</span>
          <span style={{ color: C.muted, fontFamily: FONT, fontSize: 16 }}>one clean config</span>
        </div>
        <div style={{ padding: '18px 22px', fontFamily: MONO, fontSize: 18, lineHeight: 1.42 }}>
          {MCP_LINES.map((line, i) => <JsonLine key={i} text={line} />)}
        </div>
      </div>
    </AbsoluteFill>
  );
}

const WORKFLOW_LINES = [
  { t: 'Claude Code  › analyze_image ./screenshot.png', c: C.peachDeep, at: 3 },
  { t: '  vision    ✓ OCR 128 lines · low-contrast UI issue', c: C.mintDeep, at: 19 },
  { t: '  cost      $0.0011', c: C.muted, at: 27 },
  { t: '› generate_image "isometric launch icon"', c: C.skyDeep, at: 68 },
  { t: '  image     ✓ ./out/launch-icon.png · cost $0.04', c: C.mintDeep, at: 84 },
  { t: '› generate_video "orbital sunrise"', c: C.roseDeep, at: 119 },
  { t: '  video     ✓ job_id "vid_832" · queued', c: C.lavenderDeep, at: 133 },
  { t: '  poll      ✓ status "completed" · cost $0.42', c: C.mintDeep, at: 145 },
  { t: '› get_video_status "vid_832"', c: C.butterDeep, at: 171 },
  { t: '  usage     ✓ video output · 8.0 s', c: C.mintDeep, at: 185 },
];

function WorkflowScene({ f }: { f: number }) {
  const titleA = anim(f, 0, 18);
  const stages = [
    cueStart('workflow', 'Inside your agent', 3),
    cueStart('workflow', 'Generate images', 68),
    cueStart('workflow', 'Run durable', 119),
    cueStart('workflow', 'Track generation', 171),
  ];
  const active = stages.reduce((acc, stage, index) => (f >= stage ? index : acc), 0);
  const cards = [
    { name: 'VISION', sub: 'OCR + UI issue', color: C.peachDeep, soft: C.peachSoft, icon: 'vision' as IconName },
    { name: 'IMAGE', sub: 'isometric launch icon', color: C.skyDeep, soft: C.skySoft, icon: 'vision' as IconName },
    { name: 'VIDEO', sub: 'job vid_832 · completed', color: C.roseDeep, soft: C.roseSoft, icon: 'video' as IconName },
    { name: 'ASYNC JOBS', sub: 'poll + exact cost', color: C.lavenderDeep, soft: C.lavenderSoft, icon: 'spark' as IconName },
  ];
  return (
    <AbsoluteFill style={{ padding: '142px 80px 160px', fontFamily: FONT }}>
      <div style={{ opacity: titleA, transform: `translateY(${(1 - titleA) * 18}px)` }}>
        <div style={{ color: C.skyDeep, fontSize: 22, fontWeight: 750, letterSpacing: 3.2 }}>AUTHENTIC MCP TRACE</div>
        <div style={{ color: C.ink, fontSize: 66, fontWeight: 850, letterSpacing: -2.2, marginTop: 8 }}>Inside your agent.</div>
      </div>
      <div style={{ display: 'flex', gap: 30, marginTop: 28 }}>
        <div style={{
          width: 1030, height: 610, borderRadius: 28, background: 'linear-gradient(160deg, #FCF9FF 0%, #F2ECF7 100%)',
          border: '1px solid #E6DDEF', boxShadow: '0 24px 58px rgba(110,61,206,0.14)',
          overflow: 'hidden', opacity: anim(f, 0, 20), transform: `translateY(${(1 - anim(f, 0, 20)) * 18}px)`,
          fontFamily: MONO,
        }}>
          <div style={{ height: 56, display: 'flex', alignItems: 'center', gap: 10, padding: '0 24px', background: '#FFFFFF', borderBottom: '1px solid #E6DDEF' }}>
            <span style={{ width: 11, height: 11, borderRadius: '50%', background: C.peachDeep }} />
            <span style={{ width: 11, height: 11, borderRadius: '50%', background: C.butterDeep }} />
            <span style={{ width: 11, height: 11, borderRadius: '50%', background: C.mintDeep }} />
            <span style={{ marginLeft: 12, color: C.muted, fontSize: 16 }}>openrouter-mcp — MCP host</span>
          </div>
          <div style={{ padding: '22px 28px', display: 'flex', flexDirection: 'column', gap: 12 }}>
            {WORKFLOW_LINES.map((line, i) => {
              const a = anim(f, line.at, 12);
              return (
                <div key={i} style={{ color: line.c, fontSize: 19, lineHeight: 1.35, opacity: a, transform: `translateX(${(1 - a) * 10}px)` }}>
                  {line.t}
                </div>
              );
            })}
          </div>
        </div>
        <div style={{ width: 650, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18 }}>
          {cards.map((card, i) => {
            const a = anim(f, stages[i], 16);
            const on = i === active;
            return (
              <div key={card.name} style={{
                height: 292, borderRadius: 26, padding: '22px 20px', background: card.soft,
                border: `2px solid ${on ? card.color : `${card.color}26`}`,
                boxShadow: on ? `0 18px 44px ${card.color}22` : '0 12px 30px rgba(43,33,69,0.07)',
                opacity: a, transform: `translateY(${(1 - a) * 20}px) scale(${on ? 1.02 : 1})`,
              }}>
                <div style={{ width: 52, height: 52, borderRadius: 17, background: 'rgba(255,255,255,0.76)', display: 'flex', alignItems: 'center', justifyContent: 'center', border: `1px solid ${card.color}28` }}>
                  <Icon name={card.icon} color={card.color} size={29} />
                </div>
                <div style={{ color: C.ink, fontSize: 27, fontWeight: 850, letterSpacing: 0.8, marginTop: 18 }}>{card.name}</div>
                <div style={{ color: C.inkSoft, fontFamily: FONT, fontSize: 21, marginTop: 8, lineHeight: 1.3 }}>{card.sub}</div>
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
}

function SpeedScene({ f }: { f: number }) {
  const titleA = anim(f, 0, 18);
  const zeroStart = cueStart('performance', 'Zero runtime', 51);
  const fiftySixStart = cueStart('performance', '56 KB', 99);
  const seventeenStart = cueStart('performance', '17 ms', 163);
  const testsStart = cueStart('performance', '159 tests', 211);
  const bar1 = anim(f, zeroStart, 26, easeInOut);
  const bar2 = anim(f, seventeenStart, 26, easeInOut);
  const stats = [
    { big: '0', label: 'runtime deps', color: C.mintDeep, soft: C.mintSoft, at: zeroStart },
    { big: '56 KB', label: 'entry point', color: C.lavenderDeep, soft: C.lavenderSoft, at: fiftySixStart },
    { big: '2.8×', label: 'faster startup', color: C.skyDeep, soft: C.skySoft, at: seventeenStart },
    { big: '159', label: 'tests', color: C.butterDeep, soft: C.butterSoft, at: testsStart },
  ];
  return (
    <AbsoluteFill style={{ padding: '142px 100px 160px', fontFamily: FONT }}>
      <div style={{ opacity: titleA }}>
        <div style={{ color: C.mintDeep, fontSize: 22, fontWeight: 750, letterSpacing: 3.2 }}>BUILT FOR SPEED</div>
        <div style={{ color: C.ink, fontSize: 72, fontWeight: 850, letterSpacing: -2.4, marginTop: 8 }}>Born lean. Built on Bun.</div>
      </div>
      <div style={{ display: 'flex', gap: 54, marginTop: 36 }}>
        <div style={{ width: 790, opacity: anim(f, 0, 20), transform: `translateY(${(1 - anim(f, 0, 20)) * 18}px)` }}>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 16 }}>
            <div style={{ fontSize: 204, fontWeight: 850, letterSpacing: -8, lineHeight: 0.9, color: C.ink }}>~17</div>
            <div style={{ fontSize: 64, fontWeight: 800, color: C.mintDeep }}>ms</div>
          </div>
          <div style={{ color: C.muted, fontFamily: BODY, fontSize: 25, marginTop: 2 }}>initialize + tools/list · median startup</div>
          <div style={{ marginTop: 32, display: 'flex', flexDirection: 'column', gap: 18 }}>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: C.ink, fontSize: 20, fontWeight: 700, marginBottom: 7 }}><span>Before (Node.js / v5): 47 ms</span><span>47 ms</span></div>
              <div style={{ height: 32, background: '#E2E8F0', borderRadius: 10, overflow: 'hidden' }}>
                <div style={{ width: `${bar1 * 100}%`, height: '100%', background: '#94A3B8', borderRadius: 10 }} />
              </div>
            </div>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: C.ink, fontSize: 20, fontWeight: 700, marginBottom: 7 }}><span>Now (Bun / v6.1): ~17 ms</span><span>~17 ms</span></div>
              <div style={{ height: 32, background: C.mintSoft, borderRadius: 10, overflow: 'hidden' }}>
                <div style={{ width: `${bar2 * 36.2}%`, height: '100%', background: `linear-gradient(90deg, ${C.mintDeep}, ${C.skyDeep})`, borderRadius: 10 }} />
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
                border: `1px solid ${stat.color}30`, padding: '26px 24px',
                opacity: a, transform: `translateY(${(1 - a) * 20}px)`,
              }}>
                <div style={{ fontSize: 62, fontWeight: 850, letterSpacing: -2, color: stat.color }}>{stat.big}</div>
                <div style={{ marginTop: 12, color: C.ink, fontSize: 26, fontWeight: 800 }}>{stat.label}</div>
                <div style={{ marginTop: 12, width: 44, height: 6, borderRadius: 6, background: stat.color, opacity: 0.7 }} />
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
}

function SecurityScene({ f }: { f: number }) {
  const titleA = anim(f, 0, 18);
  const sandboxedStart = cueStart('security', 'Sandboxed files', 56);
  const ssrfStart = cueStart('security', 'SSRF', 90);
  const budgetsStart = cueStart('security', 'Strict spend', 125);
  const retriesStart = cueStart('security', 'Safe, idempotent', 177);
  const rows = [
    { title: 'Sandboxed files', sub: 'reads, writes & secret names guarded', color: C.peachDeep, soft: C.peachSoft, at: sandboxedStart },
    { title: 'SSRF-guarded media', sub: 'pinned DNS, private ranges, redirect checks', color: C.skyDeep, soft: C.skySoft, at: ssrfStart },
    { title: 'Strict spend budgets', sub: 'serialized paid calls, pending video guard', color: C.mintDeep, soft: C.mintSoft, at: budgetsStart },
    { title: 'Safe idempotent retries', sub: 'ambiguous paid POSTs never replayed', color: C.butterDeep, soft: C.butterSoft, at: retriesStart },
  ];
  const shield = anim(f, 0, 24, easeInOut);
  return (
    <AbsoluteFill style={{ padding: '142px 100px 160px', fontFamily: FONT }}>
      <div style={{ display: 'flex', gap: 80, alignItems: 'center', height: '100%' }}>
        <div style={{ width: 560, opacity: anim(f, 0, 20), transform: `translateY(${(1 - anim(f, 0, 20)) * 20}px)` }}>
          <div style={{ color: C.lavenderDeep, fontSize: 22, fontWeight: 750, letterSpacing: 3.2 }}>SECURE BY DESIGN</div>
          <div style={{ color: C.ink, fontSize: 78, fontWeight: 850, letterSpacing: -2.6, lineHeight: 1.02, marginTop: 10 }}>Trust is<br />a feature.</div>
          <div style={{ marginTop: 28, width: 300, height: 300, position: 'relative' }}>
            <div style={{ position: 'absolute', inset: 14, borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,221,210,0.48), rgba(255,239,201,0.22) 60%, transparent 72%)' }} />
            <svg width="300" height="300" viewBox="0 0 330 330">
              <defs>
                <linearGradient id="shieldGrad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#BF3D1A" />
                  <stop offset="50%" stopColor="#B83276" />
                  <stop offset="100%" stopColor="#6E3DCE" />
                </linearGradient>
              </defs>
              <path d="M165 24 L272 68 V160 C272 230 222 281 165 306 C108 281 58 230 58 160 V68 Z" fill="rgba(255,255,255,0.66)" stroke="url(#shieldGrad)" strokeWidth="8" />
              <path d="M112 160 L149 198 L222 117" fill="none" stroke={C.mintDeep} strokeWidth="18" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="260" strokeDashoffset={260 - shield * 260} />
            </svg>
          </div>
        </div>
        <div style={{ flex: 1, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18 }}>
          {rows.map((row) => {
            const a = anim(f, row.at, 16);
            return (
              <div key={row.title} style={{
                minHeight: 268, padding: '26px 26px', borderRadius: 26, background: row.soft,
                border: `1px solid ${row.color}30`, opacity: a, transform: `translateY(${(1 - a) * 20}px)`,
                boxShadow: '0 14px 34px rgba(43,33,69,0.08)',
              }}>
                <div style={{ width: 48, height: 48, borderRadius: 16, background: 'rgba(255,255,255,0.78)', display: 'flex', alignItems: 'center', justifyContent: 'center', border: `1px solid ${row.color}38` }}>
                  <Icon name="check" color={row.color} size={26} />
                </div>
                <div style={{ color: C.ink, fontSize: 29, fontWeight: 850, marginTop: 18 }}>{row.title}</div>
                <div style={{ color: C.inkSoft, fontFamily: FONT, fontSize: 21, lineHeight: 1.32, marginTop: 8 }}>{row.sub}</div>
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
}

const MONTH_INDEX = (date: string) => {
  const d = new Date(`${date}T00:00:00Z`);
  return (d.getUTCFullYear() - 2026) * 12 + d.getUTCMonth() - 4 + (d.getUTCDate() - 1) / 30;
};
const MAY = 0;
const DEC = 7.6;
const CHART = { w: 1030, h: 400, pl: 64, pr: 24, pt: 28, pb: 44 };
const PLOT_W = CHART.w - CHART.pl - CHART.pr;
const PLOT_H = CHART.h - CHART.pt - CHART.pb;
const MAX_DOWNLOADS = 70000;

const SERIES = DOWNLOAD_POINTS.map((p) => ({ ...p, month: MONTH_INDEX(p.date) }));
const PLOT = SERIES.map((p) => {
  const x = CHART.pl + ((p.month - MAY) / (DEC - MAY)) * PLOT_W;
  const y = CHART.pt + (1 - p.total / MAX_DOWNLOADS) * PLOT_H;
  return { ...p, x, y, xRatio: (x - CHART.pl) / PLOT_W };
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
const MONTH_TICKS = ['May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'].map((label, month) => ({
  label,
  x: CHART.pl + ((month - MAY) / (DEC - MAY)) * PLOT_W,
}));

function DownloadsChart({ f, fps }: { f: number; fps: number }) {
  const a = anim(f, 0, 16);
  const lineProgress = anim(f, 6, 76, easeInOut);
  const lineStart = 6;
  const lineDuration = 76;
  return (
    <div style={{
      width: 1030, height: 512, borderRadius: 30, padding: '22px 22px 16px',
      background: C.cardStrong, border: '1px solid #E6DDEF',
      boxShadow: '0 22px 56px rgba(43,33,69,0.11)', opacity: a,
      transform: `translateY(${(1 - a) * 20}px)`,
    }}>
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', padding: '0 8px' }}>
        <div>
          <div style={{ color: C.peachDeep, fontFamily: FONT, fontSize: 18, fontWeight: 750, letterSpacing: 2.4 }}>CUMULATIVE DOWNLOADS</div>
          <div style={{ color: C.ink, fontFamily: FONT, fontSize: 32, fontWeight: 850, letterSpacing: -0.8, marginTop: 3 }}>The community is showing up.</div>
        </div>
        <div style={{ display: 'flex', gap: 8, paddingTop: 2 }}>
          {[['May', '4,831'], ['Aug', '21,914'], ['Oct', '39,862'], ['Dec', '66,120']].map(([month, value], i) => (
            <div key={month} style={{
              padding: '7px 10px', borderRadius: 10,
              background: i === 3 ? C.peachSoft : C.lavenderSoft,
              border: `1px solid ${i === 3 ? '#FFC4B4' : '#D6C2FF'}`,
              color: i === 3 ? C.peachDeep : C.lavenderDeep,
              fontFamily: MONO, fontSize: 14, fontWeight: 650,
            }}>{month} · {value}</div>
          ))}
        </div>
      </div>
      <svg width={CHART.w} height={CHART.h} viewBox={`0 0 ${CHART.w} ${CHART.h}`} style={{ marginTop: 10 }}>
        <defs>
          <linearGradient id="downloadArea" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#BF3D1A" stopOpacity="0.20" />
            <stop offset="60%" stopColor="#FFDDD2" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#FFDDD2" stopOpacity="0.02" />
          </linearGradient>
          <linearGradient id="downloadLine" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#BF3D1A" />
            <stop offset="55%" stopColor="#B83276" />
            <stop offset="100%" stopColor="#6E3DCE" />
          </linearGradient>
          <clipPath id="areaReveal">
            <rect x={0} y={0} width={CHART.pl + PLOT_W * lineProgress + 4} height={CHART.h} />
          </clipPath>
        </defs>
        {[20000, 40000, 60000].map((v) => {
          const y = CHART.pt + (1 - v / MAX_DOWNLOADS) * PLOT_H;
          return (
            <g key={v}>
              <line x1={CHART.pl} x2={CHART.w - CHART.pr} y1={y} y2={y} stroke="#E6DDEF" strokeWidth="1.5" />
              <text x={CHART.pl - 14} y={y + 5} textAnchor="end" fill={C.muted} fontFamily={MONO} fontSize="16">{v / 1000}K</text>
            </g>
          );
        })}
        <line x1={CHART.pl} x2={CHART.w - CHART.pr} y1={CHART.h - CHART.pb} y2={CHART.h - CHART.pb} stroke="#D9CCE6" strokeWidth="1.5" />
        {MONTH_TICKS.map((tick) => (
          <g key={tick.label}>
            <line x1={tick.x} x2={tick.x} y1={CHART.h - CHART.pb} y2={CHART.h - CHART.pb + 7} stroke="#D9CCE6" strokeWidth="1.5" />
            <text x={tick.x} y={CHART.h - 16} textAnchor="middle" fill={C.muted} fontFamily={FONT} fontSize="17" fontWeight="600">{tick.label}</text>
          </g>
        ))}
        <g clipPath="url(#areaReveal)">
          <path d={AREA_PATH} fill="url(#downloadArea)" />
        </g>
        <path
          d={LINE_PATH}
          fill="none"
          stroke="url(#downloadLine)"
          strokeWidth="7"
          strokeLinecap="round"
          strokeLinejoin="round"
          pathLength={1}
          strokeDasharray={1}
          strokeDashoffset={1 - lineProgress}
        />
        {PLOT.map((point, i) => {
          const pointStart = lineStart + point.xRatio * lineDuration;
          if (f < pointStart) return null;
          const s = spring({
            frame: Math.max(0, f - pointStart),
            fps,
            config: { damping: 200, stiffness: 110, mass: 0.7 },
          });
          const milestone = i === 0 || i === 15 || i === 24;
          return (
            <circle key={point.date} cx={point.x} cy={point.y} r={(milestone ? 6 : 4) * s} fill="#FFFDF9" stroke={i === 0 ? C.peachDeep : i === 15 ? C.roseDeep : C.lavenderDeep} strokeWidth="3" />
          );
        })}
        <text x={CHART.pl} y={CHART.pt - 10} fill={C.dim} fontFamily={MONO} fontSize="13">ALL-TIME CUMULATIVE · NPM + PYPI + DOCKER</text>
      </svg>
    </div>
  );
}

function TractionScene({ f, fps }: { f: number; fps: number }) {
  const titleA = anim(f, 0, 18);
  const versionStart = cueStart('traction', 'Version 6.1.1', 112);
  return (
    <AbsoluteFill style={{ padding: '132px 80px 160px', fontFamily: FONT }}>
      <div style={{ opacity: titleA }}>
        <div style={{ color: C.peachDeep, fontSize: 22, fontWeight: 750, letterSpacing: 3.2 }}>TRACTION + AVAILABILITY · 2026</div>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 20, marginTop: 2 }}>
          <div style={{ color: C.ink, fontSize: 104, fontWeight: 850, letterSpacing: -4.5, lineHeight: 1 }}>66,120+</div>
          <div style={{ color: C.ink, fontSize: 40, fontWeight: 750, letterSpacing: -1 }}>downloads across Docker, npm, and PyPI.</div>
        </div>
      </div>
      <div style={{ display: 'flex', gap: 28, marginTop: 20 }}>
        <DownloadsChart f={f} fps={fps} />
        <div style={{ width: 620, display: 'flex', flexDirection: 'column', gap: 18 }}>
          <div style={{
            height: 250, borderRadius: 26, padding: '20px 22px', background: C.cardStrong,
            border: '1px solid #E6DDEF', boxShadow: '0 16px 40px rgba(43,33,69,0.09)',
            opacity: anim(f, 18, 18), transform: `translateY(${(1 - anim(f, 18, 18)) * 16}px)`,
          }}>
            <div style={{ color: C.lavenderDeep, fontSize: 18, fontWeight: 750, letterSpacing: 2.3 }}>BY CHANNEL</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 15, marginTop: 16 }}>
              {CHANNELS.map((channel, i) => {
                const bar = anim(f, 26 + i * 8, 30, easeInOut);
                const max = Math.max(...CHANNELS.map((c) => c.value));
                return (
                  <div key={channel.name}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                      <span style={{ color: C.ink, fontSize: 22, fontWeight: 750 }}>{channel.name}</span>
                      <span style={{ color: C.inkSoft, fontFamily: MONO, fontSize: 18, fontWeight: 700 }}>{channel.value.toLocaleString('en-US')}</span>
                    </div>
                    <div style={{ height: 12, borderRadius: 99, background: channel.soft, marginTop: 5, overflow: 'hidden' }}>
                      <div style={{ width: `${(channel.value / max) * 100 * bar}%`, height: '100%', borderRadius: 99, background: channel.color }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
          <div style={{
            height: 250, borderRadius: 26, padding: '20px 22px', background: C.butterSoft,
            border: '1px solid #FFDD9E', boxShadow: '0 16px 40px rgba(158,94,5,0.10)',
            opacity: anim(f, versionStart, 18), transform: `translateY(${(1 - anim(f, versionStart, 18)) * 16}px)`,
          }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ color: C.butterDeep, fontSize: 18, fontWeight: 750, letterSpacing: 2.3 }}>AVAILABLE NOW</div>
              <div style={{ padding: '7px 14px', borderRadius: 999, background: 'rgba(255,255,255,0.7)', border: '1px solid #FFDD9E', color: C.ink, fontFamily: MONO, fontSize: 17, fontWeight: 700 }}>v6.1.1</div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginTop: 18 }}>
              {['npm', 'PyPI', 'Docker Hub', 'GHCR'].map((name) => (
                <div key={name} style={{
                  padding: '12px 14px', borderRadius: 14, background: 'rgba(255,255,255,0.68)',
                  border: '1px solid #FFDD9E', color: C.ink, fontFamily: FONT, fontSize: 22, fontWeight: 750,
                }}>{name}</div>
              ))}
            </div>
            <div style={{ color: C.inkSoft, fontFamily: BODY, fontSize: 19, marginTop: 15 }}>Version 6.1.1 is live now — including GHCR.</div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
}

function OutroScene({ f }: { f: number }) {
  const a = anim(f, 0, 20);
  const cmd = 'bunx @stabgan/openrouter-mcp-multimodal';
  const cmdStart = cueStart('outro', 'Run it with bunx', 87);
  const starStart = cueStart('outro', 'Star the repo', 135);
  const cmdA = anim(f, cmdStart, 18);
  const starA = anim(f, starStart, 18);
  const urlA = anim(f, starStart, 18);
  const pulse = 0.5 + Math.sin(Math.max(0, f - (starStart + 16)) / 10) * 0.5;
  return (
    <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', fontFamily: FONT }}>
      <div style={{ textAlign: 'center', opacity: a, transform: `translateY(${(1 - a) * 18}px) scale(${0.96 + a * 0.04})` }}>
        <div style={{ width: 120, height: 120, margin: '0 auto 22px', borderRadius: 34, overflow: 'hidden', border: '1px solid #E6DDEF', boxShadow: '0 20px 52px rgba(43,33,69,0.16)' }}>
          <Img src={staticFile('logo.png')} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        </div>
        <div style={{ fontSize: 76, fontWeight: 850, letterSpacing: -3, color: C.ink, lineHeight: 0.98 }}>OpenRouter MCP Multimodal</div>
        <div style={{
          fontSize: 36, fontWeight: 750, letterSpacing: -0.8, marginTop: 18,
          background: `linear-gradient(100deg, ${C.peachDeep}, ${C.roseDeep}, ${C.lavenderDeep})`,
          WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent',
        }}>
          Every model. Every modality. One MCP server.
        </div>
        <div style={{
          margin: '30px auto 0', width: 980, padding: '18px 24px', borderRadius: 17,
          background: 'linear-gradient(160deg, #FCF9FF 0%, #F2ECF7 100%)',
          border: '1px solid #E6DDEF', fontFamily: MONO, fontSize: 20, color: C.ink, textAlign: 'center',
          boxShadow: '0 16px 40px rgba(110,61,206,0.14)', whiteSpace: 'nowrap',
          opacity: cmdA, transform: `translateY(${(1 - cmdA) * 16}px)`,
        }}>
          $ {cmd}
        </div>
        <div style={{
          margin: '22px auto 0', width: 720, padding: '17px 22px', borderRadius: 18,
          background: 'linear-gradient(105deg, #FFEFC9 0%, #FFDDEC 100%)',
          border: '1px solid #FFDD9E', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 14,
          opacity: starA, transform: `translateY(${(1 - starA) * 16}px) scale(${0.94 + starA * 0.06 + pulse * 0.012})`,
          boxShadow: '0 14px 34px rgba(158,94,5,0.14)',
        }}>
          <Icon name="github" color={C.ink} size={30} />
          <div style={{ color: C.ink, fontFamily: FONT, fontSize: 26, fontWeight: 850 }}>Star on GitHub</div>
        </div>
        <div style={{ marginTop: 18, color: C.muted, fontFamily: MONO, fontSize: 18, opacity: urlA }}>
          github.com/stabgan/openrouter-mcp-multimodal
        </div>
      </div>
    </AbsoluteFill>
  );
}

const SCENE_COMPONENTS: Record<string, React.FC<{ f: number; fps: number }>> = {
  hook: HookScene,
  capabilities: CapabilitiesScene,
  workflow: WorkflowScene,
  performance: SpeedScene,
  security: SecurityScene,
  traction: TractionScene,
  outro: OutroScene,
};

export const Demo: React.FC<{ showCaptions?: boolean }> = ({ showCaptions = true }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill style={{ background: C.bg, color: C.ink }}>
      <Backdrop frame={frame} />
      <BrandBar frame={frame} />
      {SCENES.map((scene) => {
        const Scene = SCENE_COMPONENTS[scene.id];
        if (!Scene) throw new Error(`Unknown scene id: ${scene.id}`);
        return (
          <SceneWindow key={scene.id} frame={frame} start={scene.startFrame} end={scene.endFrame}>
            {(f) => <Scene f={f} fps={fps} />}
          </SceneWindow>
        );
      })}
      <Caption frame={frame} show={showCaptions} />
    </AbsoluteFill>
  );
};
