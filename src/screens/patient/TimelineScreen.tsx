import { useState } from 'react';
import {
  Building2,
  MessageSquare,
  Monitor,
  MoreHorizontal,
  Phone,
  Pill,
  Plus,
  ScanSearch,
  Menu,
} from 'lucide-react';
import { Segmented, Sheet, TopBar } from '../../components/ui';
import { NavFn } from './types';

type VItem = {
  id: string;
  day: string;
  month: string;
  kind: 'appt' | 'rem';
  icon: 'video' | 'clinic' | 'pill' | 'scan';
  time: string;
  title: string;
  sub: string;
  badge?: string;
  every?: string;
};

const initialItems: VItem[] = [
  { id: 'v1', day: '25', month: 'Jun', kind: 'appt', icon: 'video', time: '10:00-12:00', title: 'Dr. Jim Robb', sub: '2 prescriptions · Online visit' },
  { id: 'v2', day: '25', month: 'Jun', kind: 'appt', icon: 'clinic', time: '21:00-22:00', title: 'Dr. Jim Robb', sub: 'In-Person · 2 km away' },
  { id: 'v3', day: '25', month: 'Jun', kind: 'rem', icon: 'pill', time: '8 am', title: 'Acetaminophen', sub: 'Next on 4 pm', every: '3 hours' },
  { id: 'v4', day: '25', month: 'Jun', kind: 'rem', icon: 'pill', time: 'now', title: 'Chlorhexidine Rinse', sub: '80cc / Night', badge: 'now', every: '12 hours' },
  { id: 'v5', day: '27', month: 'Jun', kind: 'rem', icon: 'scan', time: '10 am', title: 'Submit a record', sub: '3D scan · Ordered by Dr. Robb', every: '3 days' },
];

const months = ['June', 'July', 'August', 'September'];

export function TimelineScreen({
  go,
  onBack,
  onOpenMenu,
}: {
  go: NavFn;
  onBack: () => void;
  onOpenMenu: () => void;
}) {
  const [filter, setFilter] = useState<'all' | 'rem' | 'appt'>('all');
  const [month, setMonth] = useState('June');
  const [selected, setSelected] = useState<VItem | null>(null);

  const list = initialItems.filter((it) => (filter === 'all' ? true : it.kind === filter));

  const renderIcon = (ic: VItem['icon']) => {
    if (ic === 'video') return <Monitor size={19} />;
    if (ic === 'clinic') return <Building2 size={19} />;
    if (ic === 'pill') return <Pill size={19} />;
    return <ScanSearch size={19} />;
  };

  return (
    <>
      <TopBar
        title="Timeline"
        onBack={onBack}
        right={
          <button className="icon-btn" onClick={onOpenMenu} aria-label="Menu">
            <Menu size={20} />
          </button>
        }
      />
      <div className="screen-body" style={{ position: 'relative' }}>
        <Segmented
          value={filter}
          onChange={setFilter}
          options={[
            { value: 'all', label: '• All' },
            { value: 'rem', label: '• Reminder' },
            { value: 'appt', label: '• Appointment' },
          ]}
        />

        <div className="month-strip">
          {months.map((m) => (
            <button key={m} className={'month-pill' + (month === m ? ' on' : '')} onClick={() => setMonth(m)}>
              {m}
            </button>
          ))}
        </div>

        {list.map((it) => (
          <div key={it.id} className="vtl-row">
            <div className="vtl-day">
              <div className="vtl-day-circle">{it.day}</div>
              <span>{it.month}</span>
            </div>
            <button className={'vtl-card ' + it.kind} onClick={() => setSelected(it)}>
              <span className="vtl-ic">{renderIcon(it.icon)}</span>
              <div className="vtl-body">
                {it.badge ? (
                  <span className="tm-badge" style={{ marginBottom: 3 }}>{it.badge}</span>
                ) : (
                  <strong>{it.time}</strong>
                )}
                <span>{it.title}</span>
                <small>{it.sub}</small>
              </div>
              <MoreHorizontal size={18} style={{ opacity: 0.85, flexShrink: 0 }} />
            </button>
          </div>
        ))}

        <button className="fab-pill" onClick={() => go('add-reminder')}>
          Add <Plus size={16} />
        </button>
      </div>

      {selected && (
        <Sheet onClose={() => setSelected(null)}>
          <h3 style={{ margin: '0 0 14px', textAlign: 'center', fontSize: 16.5 }}>Reminder details</h3>

          {selected.kind === 'appt' ? (
            <>
              <p style={{ margin: '0 0 12px', fontSize: 12.5, color: 'var(--ink-2)', lineHeight: 1.5 }}>
                Your reservation was successfully made. There will be an automated online call at exact time. Make sure you are online 5 minutes before.
              </p>
              <div style={{ background: 'var(--mint)', borderRadius: 18, padding: 14, display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
                <div>
                  <strong style={{ display: 'block', fontSize: 15, color: 'var(--mint-ink)' }}>{selected.title}</strong>
                  <span style={{ fontSize: 12, color: 'var(--mint-ink)', opacity: 0.85 }}>orthodontics specialist</span>
                  <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--mint-ink)', marginTop: 6 }}>Paid: CAD 12</div>
                </div>
                <div style={{ background: '#fff', borderRadius: 12, padding: '8px 10px', textAlign: 'center', fontSize: 11.5, fontWeight: 700 }}>
                  <div>{selected.day} {selected.month.toUpperCase()}</div>
                  <div style={{ color: 'var(--primary)', marginTop: 3 }}>{selected.time}</div>
                </div>
              </div>
            </>
          ) : (
            <>
              <div className="vtl-card rem" style={{ marginBottom: 12 }}>
                <span className="vtl-ic">{renderIcon(selected.icon)}</span>
                <div className="vtl-body">
                  <strong>{selected.time}</strong>
                  <span>{selected.title}</span>
                  <small>{selected.sub}</small>
                </div>
                {selected.every && (
                  <div style={{ background: '#fff', color: 'var(--ink)', borderRadius: 12, padding: '6px 10px', textAlign: 'center', fontSize: 11 }}>
                    <div>Every</div>
                    <strong style={{ fontSize: 14 }}>{selected.every}</strong>
                  </div>
                )}
              </div>
              <div style={{ background: '#b3e6dc', color: '#17544d', borderRadius: 12, padding: '8px 12px', fontSize: 11.5, fontWeight: 700, display: 'flex', justifyContent: 'space-between', marginBottom: 14 }}>
                <span>Reminder will end after 3 weeks</span>
                <span>12 days remained</span>
              </div>
            </>
          )}

          {selected.icon === 'scan' ? (
            <button
              className="btn btn-primary"
              style={{ marginBottom: 9 }}
              onClick={() => { setSelected(null); go('record-detail'); }}
            >
              Submit a record
            </button>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 10 }}>
              <button
                className="btn btn-primary"
                style={{ borderRadius: 16, flexDirection: 'column', gap: 4, padding: '14px 10px' }}
                onClick={() => { setSelected(null); go('consult'); }}
              >
                <MessageSquare size={18} />
                <span style={{ fontSize: 12.5 }}>Chat your Doctor</span>
              </button>
              <button
                className="btn btn-primary"
                style={{ borderRadius: 16, flexDirection: 'column', gap: 4, padding: '14px 10px' }}
                onClick={() => { setSelected(null); go('consult'); }}
              >
                <Phone size={18} />
                <span style={{ fontSize: 12.5 }}>Call your Doctor</span>
              </button>
            </div>
          )}

          <button className="btn btn-outline" onClick={() => setSelected(null)}>
            close
          </button>
        </Sheet>
      )}
    </>
  );
}

export function AddReminder({ onBack }: { onBack: () => void }) {
  const [title, setTitle] = useState('Appointment to Dr. Jim Robb');
  const [repeat, setRepeat] = useState(true);
  const [note, setNote] = useState('');
  const [saved, setSaved] = useState(false);

  return (
    <>
      <TopBar title="Add reminder" onBack={onBack} />
      <div className="screen-body">
        {saved && (
          <div style={{ background: 'var(--mint)', color: 'var(--mint-ink)', padding: 11, borderRadius: 14, fontSize: 13, fontWeight: 700, marginBottom: 12 }}>
            Reminder added to your Timeline!
          </div>
        )}

        <label className="field-label" style={{ marginTop: 4 }}>Title</label>
        <input className="input-pill" value={title} onChange={(e) => setTitle(e.target.value)} />

        <div className="card" style={{ marginTop: 14 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
            <strong style={{ fontSize: 14 }}>Repeat Every day</strong>
            <button
              onClick={() => setRepeat((r) => !r)}
              style={{
                width: 44,
                height: 24,
                borderRadius: 99,
                background: repeat ? 'var(--primary)' : '#d2e0df',
                position: 'relative',
                transition: '0.18s',
              }}
            >
              <span
                style={{
                  position: 'absolute',
                  top: 3,
                  left: repeat ? 22 : 3,
                  width: 18,
                  height: 18,
                  borderRadius: 99,
                  background: '#fff',
                  transition: '0.18s',
                }}
              />
            </button>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, padding: '6px 0', color: 'var(--ink-2)' }}>
            <span>start from</span>
            <strong>22 MAY · 10:00 AM</strong>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, padding: '6px 0', color: 'var(--ink-2)' }}>
            <span>end at</span>
            <strong>22 MAY · 12:00 AM</strong>
          </div>
        </div>

        <div className="card" style={{ marginTop: 12 }}>
          <strong style={{ display: 'block', fontSize: 13.5, marginBottom: 6 }}>We will notify you:</strong>
          <div style={{ fontSize: 13, color: 'var(--ink-2)' }}>• 10 minutes before</div>
        </div>

        <label className="field-label">Note</label>
        <textarea
          className="textarea"
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="Tell something about this reminder"
        />

        <button className="btn btn-primary" style={{ marginTop: 16 }} onClick={() => setSaved(true)}>
          Add
        </button>
      </div>
    </>
  );
}
