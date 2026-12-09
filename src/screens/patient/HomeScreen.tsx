import { BookOpen, CalendarPlus, ScanSearch, Sparkles } from 'lucide-react';
import { patient } from '../../data';
import { Avatar } from '../../components/ui';
import { NavFn } from './types';

export function HomeScreen({ go }: { go: NavFn }) {
  return (
    <div className="screen-body">
      <div className="home-hero">
        <h2>Welcome {patient.first}</h2>
        <p>today is Sun, Jun 13</p>
      </div>

      <div className="home-grid">
        <button className="home-tile" onClick={() => go('profile')}>
          <div className="tile-top">
            <Avatar src={patient.avatar} size={46} radius={99} ring />
          </div>
          <div>
            <strong>Profile</strong>
            <span>and records</span>
          </div>
        </button>

        <button className="home-tile" onClick={() => go('blog')}>
          <div className="tile-top">
            <span style={{ width: 42, height: 42, borderRadius: 14, background: '#eef4ff', color: 'var(--primary)', display: 'grid', placeItems: 'center' }}>
              <BookOpen size={20} />
            </span>
          </div>
          <div>
            <strong>Blog</strong>
            <span>22 articles for you</span>
          </div>
        </button>
      </div>

      <div className="follow-card">
        <div className="follow-head">
          <strong>Following up</strong>
          <button onClick={() => go('timeline')}>View upcoming events</button>
        </div>
        <div className="follow-strip">
          <button className="f-pill amber" onClick={() => go('consult')}>
            <small>Video</small>
            12:30
          </button>
          <button className="f-pill teal" onClick={() => go('record-detail')}>
            <small>3D Scan</small>
            15:00
          </button>
          <button className="f-pill mint" onClick={() => go('add-reminder')}>
            <small>Brush</small>
            20:30
          </button>
          <button className="f-pill more" onClick={() => go('timeline')}>
            And 5 more
          </button>
        </div>
      </div>

      <div className="home-grid">
        <button className="home-tile cta" onClick={() => go('book')}>
          <div className="tile-top">
            <CalendarPlus size={26} strokeWidth={2} />
          </div>
          <div>
            <strong>Set</strong>
            <span>an appointment</span>
          </div>
        </button>

        <button className="home-tile cta" onClick={() => go('records')}>
          <div className="tile-top">
            <ScanSearch size={26} strokeWidth={2} />
          </div>
          <div>
            <strong>Submit</strong>
            <span>a record</span>
          </div>
        </button>
      </div>

      <div className="ai-banner">
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <Sparkles size={20} />
          <div>
            <strong>AI Dentistry Experience</strong>
            <span>Automated 3D cavity & aligner tracking</span>
          </div>
        </div>
        <span className="ai-tag">Coming Soon</span>
      </div>
    </div>
  );
}
