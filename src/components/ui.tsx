import { ReactNode, useLayoutEffect, useRef } from 'react';
import { ChevronLeft, Star } from 'lucide-react';
import gsap from 'gsap';
import { getDur } from './Motion';

export function StatusBar({ dark = false }: { dark?: boolean }) {
  return (
    <div className={'statusbar' + (dark ? ' dark' : '')}>
      <span className="sb-time">9:41</span>
      <span className="sb-icons">
        <svg width="18" height="11" viewBox="0 0 18 11" fill="currentColor"><rect x="0" y="7" width="3" height="4" rx="1" /><rect x="5" y="5" width="3" height="6" rx="1" /><rect x="10" y="2.5" width="3" height="8.5" rx="1" /><rect x="15" y="0" width="3" height="11" rx="1" /></svg>
        <svg width="16" height="11" viewBox="0 0 16 11" fill="currentColor"><path d="M8 2.2c2.3 0 4.4.9 6 2.4l1.2-1.3A10.4 10.4 0 0 0 8 .4C5.2.4 2.7 1.5.8 3.3L2 4.6a8.6 8.6 0 0 1 6-2.4Zm0 3.4c1.4 0 2.6.5 3.6 1.4l1.2-1.3A7 7 0 0 0 8 3.8a7 7 0 0 0-4.8 1.9L4.4 7C5.4 6.1 6.6 5.6 8 5.6Zm0 3.3c.5 0 1 .2 1.3.5L8 10.8 6.7 9.4c.3-.3.8-.5 1.3-.5Z" /></svg>
        <svg width="26" height="12" viewBox="0 0 26 12" fill="none"><rect x="0.5" y="0.5" width="22" height="11" rx="3.5" stroke="currentColor" opacity=".4" /><rect x="2" y="2" width="19" height="8" rx="2" fill="currentColor" /><path d="M24 4v4c.8-.3 1.3-1.1 1.3-2S24.8 4.3 24 4Z" fill="currentColor" opacity=".5" /></svg>
      </span>
    </div>
  );
}

export function TopBar({ title, onBack, right, tone }: { title?: ReactNode; onBack?: () => void; right?: ReactNode; tone?: 'coral' }) {
  return (
    <div className="topbar">
      <div className="tb-side">
        {onBack && (
          <button className="icon-btn" onClick={onBack} aria-label="Back">
            <ChevronLeft size={24} />
          </button>
        )}
      </div>
      <div className={'tb-title' + (tone ? ' ' + tone : '')}>{title}</div>
      <div className="tb-side right">{right}</div>
    </div>
  );
}

export function Avatar({ src, size = 44, radius, ring }: { src: string; size?: number; radius?: number; ring?: boolean }) {
  return (
    <img
      className={'avatar' + (ring ? ' ring' : '')}
      src={src}
      alt=""
      width={size}
      height={size}
      style={{ width: size, height: size, borderRadius: radius ?? size / 2.6 }}
      loading="lazy"
    />
  );
}

export function Stars({ value, size = 13 }: { value: number; size?: number }) {
  return (
    <span className="stars">
      {[1, 2, 3, 4, 5].map((i) => (
        <Star key={i} size={size} fill={i <= Math.round(value) ? 'currentColor' : 'none'} strokeWidth={1.6} />
      ))}
    </span>
  );
}

export function Sheet({ children, onClose, className = '' }: { children: ReactNode; onClose?: () => void; className?: string }) {
  const sheetRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      if (bgRef.current) {
        gsap.fromTo(bgRef.current, { opacity: 0 }, { opacity: 1, duration: getDur(0.24), ease: 'power2.out' });
      }
      if (sheetRef.current) {
        gsap.fromTo(
          sheetRef.current,
          { y: 56, opacity: 0, scale: 0.98 },
          { y: 0, opacity: 1, scale: 1, duration: getDur(0.38), ease: 'power4.out', clearProps: 'transform' },
        );
      }
    });
    return () => ctx.revert();
  }, []);

  return (
    <div className="sheet-wrap">
      <div ref={bgRef} className="sheet-backdrop" onClick={onClose} />
      <div ref={sheetRef} className={'sheet ' + className}>
        <div className="sheet-grip" />
        {children}
      </div>
    </div>
  );
}

export function Segmented<T extends string>({ value, options, onChange }: { value: T; options: { value: T; label: ReactNode }[]; onChange: (v: T) => void }) {
  return (
    <div className="segmented">
      {options.map((o) => (
        <button key={o.value} className={value === o.value ? 'on' : ''} onClick={() => onChange(o.value)}>
          {o.label}
        </button>
      ))}
    </div>
  );
}

/** Stylized dental panoramic X-ray drawn in SVG (placeholder art). */
export function XrayArt({ className = '' }: { className?: string }) {
  const upper = Array.from({ length: 14 });
  return (
    <svg className={'xray-art ' + className} viewBox="0 0 400 200" preserveAspectRatio="xMidYMid slice">
      <defs>
        <radialGradient id="xg" cx="50%" cy="50%" r="70%">
          <stop offset="0%" stopColor="#3a3f46" />
          <stop offset="100%" stopColor="#0c0e11" />
        </radialGradient>
        <filter id="xb"><feGaussianBlur stdDeviation="1.4" /></filter>
      </defs>
      <rect width="400" height="200" fill="url(#xg)" />
      <path d="M40 60 Q200 -10 360 60" stroke="#6b7480" strokeWidth="22" fill="none" opacity=".35" filter="url(#xb)" />
      <path d="M50 150 Q200 215 350 150" stroke="#6b7480" strokeWidth="24" fill="none" opacity=".35" filter="url(#xb)" />
      <g filter="url(#xb)" fill="#e8ecf0">
        {upper.map((_, i) => {
          const t = i / 13;
          const x = 70 + t * 260;
          const y = 92 - Math.sin(t * Math.PI) * 18;
          const w = i > 4 && i < 9 ? 14 : 18;
          return <rect key={'u' + i} x={x - w / 2} y={y - 40} width={w} height={44} rx={6} opacity={0.75 + (i % 3) * 0.07} />;
        })}
        {upper.map((_, i) => {
          const t = i / 13;
          const x = 72 + t * 256;
          const y = 108 + Math.sin(t * Math.PI) * 18;
          const w = i > 4 && i < 9 ? 12 : 18;
          return <rect key={'l' + i} x={x - w / 2} y={y} width={w} height={44} rx={6} opacity={0.7 + (i % 4) * 0.06} />;
        })}
      </g>
      <rect x="250" y="56" width="16" height="10" rx="3" fill="#fff" opacity=".95" />
      <rect x="128" y="132" width="18" height="10" rx="3" fill="#fff" opacity=".95" />
    </svg>
  );
}

const coverThemes: Record<string, [string, string, string]> = {
  blog1: ['#dff0ff', '#a9d2ff', '#2f6bdb'],
  blog2: ['#e5f7ef', '#a8e3c6', '#1f9b6a'],
  blog3: ['#fff1e0', '#ffd09a', '#e08a1e'],
  clinic: ['#eceffe', '#c4cbfb', '#5a62d6'],
  case1: ['#fde9f2', '#f6b6d3', '#c8457f'],
};

/** Soft illustrated cover used for blog posts & cases (placeholder art). */
export function Cover({ kind, className = '' }: { kind: string; className?: string }) {
  if (kind === 'xray') return <XrayArt className={className} />;
  const [a, b, c] = coverThemes[kind] ?? coverThemes.blog1;
  return (
    <svg className={'cover-art ' + className} viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id={'cg' + kind} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={a} />
          <stop offset="1" stopColor={b} />
        </linearGradient>
      </defs>
      <rect width="320" height="180" fill={`url(#cg${kind})`} />
      <circle cx="260" cy="30" r="70" fill="#fff" opacity=".35" />
      <circle cx="40" cy="170" r="60" fill="#fff" opacity=".25" />
      <g transform="translate(118 34)" fill="#fff" stroke={c} strokeWidth="5" strokeLinejoin="round">
        <path d="M42 4c-14 0-28 6-34 20-7 17 0 36 6 52 4 12 4 34 14 38 9 3 10-22 14-32 2-5 6-8 0 0 4 10 5 35 14 32 10-4 10-26 14-38 6-16 13-35 6-52C70 10 56 4 42 4Z" transform="scale(1.05)" />
      </g>
      <g fill={c} opacity=".9">
        <circle cx="96" cy="58" r="5" />
        <circle cx="232" cy="122" r="4" />
        <path d="M222 50l4 9 9 4-9 4-4 9-4-9-9-4 9-4z" />
        <path d="M80 118l3 6 6 3-6 3-3 6-3-6-6-3 6-3z" />
      </g>
    </svg>
  );
}

/** Intraoral photo with variations from one source image. */
export function Intraoral({ n, className = '' }: { n: number; className?: string }) {
  const variants = [
    { transform: 'scale(1.15)', objectPosition: '50% 40%', filter: 'none' },
    { transform: 'scaleX(-1) scale(1.35)', objectPosition: '30% 60%', filter: 'saturate(1.1) brightness(1.04)' },
    { transform: 'scale(1.6)', objectPosition: '70% 30%', filter: 'hue-rotate(-6deg)' },
    { transform: 'scaleY(-1) scale(1.25)', objectPosition: '50% 50%', filter: 'brightness(1.05)' },
  ];
  const v = variants[n % variants.length];
  return (
    <div className={'intraoral ' + className}>
      <img src="/img/intraoral.jpg" alt="Intraoral capture" style={v} loading="lazy" />
    </div>
  );
}
