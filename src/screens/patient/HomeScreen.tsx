import { CalendarPlus, Menu, ScanSearch, Sparkles } from 'lucide-react';
import { patient } from '../../data';
import { Avatar } from '../../components/ui';
import { NavFn } from './types';

export function HomeScreen({
  go,
  onOpenMenu,
}: {
  go: NavFn;
  onOpenMenu: () => void;
}) {
  return (
    <div className="screen-body" style={{ paddingTop: 6 }}>
      <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
        <button className="icon-btn" onClick={onOpenMenu} aria-label="Menu">
          <Menu size={20} />
        </button>
      </div>

      <div className="home-hero" style={{ paddingTop: 4 }}>
        <h2>Dental Care</h2>
        <p>today is Sun, Jun 13</p>
      </div>

      <div className="user-card">
        <Avatar src={patient.avatar} size={52} radius={16} />
        <div style={{ flex: 1 }}>
          <strong style={{ display: 'block', fontSize: 17 }}>{patient.first}</strong>
          <span style={{ fontSize: 13, color: 'var(--ink-2)' }}>{patient.last}</span>
        </div>
        <div style={{ textAlign: 'right' }}>
          <span style={{ display: 'block', fontSize: 12.5, fontWeight: 700, color: 'var(--sage)' }}>CAD 124</span>
          <button
            onClick={() => go('profile')}
            style={{ fontSize: 12.5, fontWeight: 700, color: 'var(--primary)', marginTop: 4 }}
          >
            view profile
          </button>
        </div>
      </div>

      <div className="home-grid">
        <button className="home-tile cta" onClick={() => go('book')}>
          <div className="tile-top">
            <CalendarPlus size={24} strokeWidth={2} />
          </div>
          <div>
            <strong>Set <span style={{ display: 'inline', fontSize: 13, fontWeight: 400 }}>an</span></strong>
            <span>Appointment</span>
          </div>
        </button>

        <button className="home-tile cta" onClick={() => go('records')}>
          <div className="tile-top">
            <ScanSearch size={24} strokeWidth={2} />
          </div>
          <div>
            <strong>Submit <span style={{ display: 'inline', fontSize: 13, fontWeight: 400 }}>a</span></strong>
            <span>Record</span>
          </div>
        </button>
      </div>

      <div className="timeline-mini">
        <div className="tm-head">
          <div>
            <strong style={{ fontSize: 16 }}>Timeline</strong>
            <span style={{ fontSize: 11.5, color: 'var(--muted)', marginLeft: 7 }}>reminder &amp; history</span>
          </div>
          <span style={{ fontSize: 11.5, fontWeight: 700, color: 'var(--coral)' }}>7 task today</span>
        </div>

        <div className="tm-row">
          <button className="tm-tile now" onClick={() => go('timeline')}>
            <span className="tm-badge">now</span>
            <strong style={{ fontSize: 12 }}>9:30 am</strong>
          </button>
          <button className="tm-tile next" onClick={() => go('consult')}>
            <span className="tm-badge soft">next</span>
            <strong style={{ fontSize: 12 }}>10 am</strong>
          </button>
          <div style={{ flex: 1, display: 'flex', justifyContent: 'flex-end' }}>
            <button className="btn btn-outline btn-sm" onClick={() => go('timeline')}>
              Show all
            </button>
          </div>
        </div>
      </div>

      <div className="blog-mini">
        <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
          <strong style={{ fontSize: 16 }}>Blog</strong>
          <span style={{ fontSize: 11, fontWeight: 700, padding: '3px 9px', borderRadius: 999, background: 'var(--coral)', color: '#fff' }}>
            5 new
          </span>
        </div>
        <button className="btn btn-outline btn-sm" onClick={() => go('blog')}>
          Read
        </button>
      </div>

      <div className="ai-banner">
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <Sparkles size={19} />
          <div>
            <strong>AI Dentistry Experience</strong>
            <span>Automated 3D cavity &amp; aligner tracking</span>
          </div>
        </div>
        <span className="ai-tag">Coming Soon</span>
      </div>
    </div>
  );
}
