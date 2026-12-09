import { useState } from 'react';
import {
  BellOff,
  CalendarClock,
  CalendarPlus,
  FileText,
  MoreHorizontal,
  Phone,
  Plus,
  Trash2,
  XCircle,
} from 'lucide-react';
import { doctors, timeline } from '../../data';
import { Avatar, Segmented, TopBar } from '../../components/ui';
import { NavFn } from './types';

export function TimelineScreen({ go, onBack }: { go: NavFn; onBack: () => void }) {
  const [tab, setTab] = useState<'all' | 'appointments' | 'reminders'>('all');
  const [openId, setOpenId] = useState<string | null>('t4');
  const [toast, setToast] = useState<string | null>(null);

  const items = timeline.filter((t) =>
    tab === 'all' ? true : tab === 'appointments' ? t.kind === 'appointment' : t.kind === 'reminder',
  );

  const past = items.filter((i) => !i.upcoming);
  const upcoming = items.filter((i) => i.upcoming);

  const flash = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2200);
  };

  const renderCard = (t: (typeof timeline)[number]) => {
    const doc = t.doctor ? doctors.find((d) => d.id === t.doctor) : undefined;
    const isOpen = openId === t.id;
    return (
      <div key={t.id} className={'tl-card' + (t.status === 'Ongoing' ? ' ongoing' : '')}>
        <div className="tl-date">
          <strong>{t.day}</strong>
          <span>{t.month}.</span>
          <small>{t.time}</small>
        </div>
        <div className="tl-main">
          <div className="tl-top">
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, minWidth: 0 }}>
              {doc && <Avatar src={doc.avatar} size={36} radius={99} />}
              <h4 style={{ margin: 0 }}>{doc ? doc.name : t.title}</h4>
            </div>
            {t.status && <span className={'status-pill ' + t.status}>{t.status}</span>}
          </div>

          <div className="tl-sub">
            {doc ? (
              <>
                <span>{doc.title} · {t.mode}</span>
                <span>{doc.address.split(',')[0]}</span>
                {t.prescription && <span style={{ color: 'var(--primary)', fontWeight: 700 }}>Prescription is added</span>}
              </>
            ) : (
              <span>{t.subtitle}</span>
            )}
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 6 }}>
            <button
              onClick={() => setOpenId(isOpen ? null : t.id)}
              style={{
                padding: '2px 10px',
                borderRadius: 999,
                border: '1.5px solid #96b9ff',
                color: 'var(--primary)',
                display: 'inline-flex',
                alignItems: 'center',
              }}
              aria-label="Actions"
            >
              <MoreHorizontal size={16} />
            </button>
          </div>

          {isOpen && (
            <div className="tl-actions" style={{ gridTemplateColumns: t.kind === 'appointment' ? 'repeat(4, 1fr)' : 'repeat(3, 1fr)' }}>
              {t.kind === 'appointment' ? (
                <>
                  <button className="tl-act" onClick={() => go('prescription')}><FileText size={15} />Rx</button>
                  <button className="tl-act" onClick={() => go('pick-time', { doctorId: doc?.id })}><CalendarClock size={15} />Reschedule</button>
                  <button className="tl-act" onClick={() => flash('Cancellation & refund policy: free up to 24h before.')}><XCircle size={15} />Cancel</button>
                  <button className="tl-act" onClick={() => go('consult')}><Phone size={15} />Consult</button>
                </>
              ) : (
                <>
                  <button className="tl-act" onClick={() => flash('Reminder muted for today')}><BellOff size={15} />Mute</button>
                  <button className="tl-act" onClick={() => flash('Postponed by 1 hour')}><CalendarClock size={15} />Postpone</button>
                  <button className="tl-act" onClick={() => flash('Reminder removed')}><Trash2 size={15} />Delete</button>
                </>
              )}
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <>
      <TopBar
        title="Timeline"
        onBack={onBack}
        right={
          <button className="icon-btn" onClick={() => go('add-reminder')} aria-label="Add reminder">
            <Plus size={22} />
          </button>
        }
      />
      <div className="screen-body">
        {toast && (
          <div style={{ background: 'var(--ink)', color: '#fff', padding: '10px 14px', borderRadius: 14, fontSize: 12.5, marginBottom: 10 }}>
            {toast}
          </div>
        )}

        <div style={{ marginBottom: 14 }}>
          <Segmented
            value={tab}
            onChange={setTab}
            options={[
              { value: 'all', label: 'All' },
              { value: 'appointments', label: 'Appointments' },
              { value: 'reminders', label: 'Reminders' },
            ]}
          />
        </div>

        {past.map(renderCard)}
        {upcoming.length > 0 && <div className="tl-divider">Upcoming ...</div>}
        {upcoming.map(renderCard)}

        <button className="btn btn-soft" style={{ marginTop: 8 }} onClick={() => go('add-reminder')}>
          <CalendarPlus size={17} /> Add hygiene or medication reminder
        </button>
      </div>
    </>
  );
}

export function AddReminder({ onBack }: { onBack: () => void }) {
  const [kind, setKind] = useState<'hygiene' | 'med'>('hygiene');
  const [freq, setFreq] = useState<'once' | 'twice' | 'thrice'>('twice');
  const [medName, setMedName] = useState('Chlorhexidine 0.12% Oral Rinse');
  const [saved, setSaved] = useState(false);

  const times =
    freq === 'once'
      ? [['Night', '22:30']]
      : freq === 'twice'
        ? [['Morning', '07:30'], ['Night', '23:00']]
        : [['Morning', '08:00'], ['Afternoon', '14:00'], ['Night', '23:00']];

  return (
    <>
      <TopBar
        title="New Reminder"
        onBack={onBack}
        right={<button className="text-btn" onClick={() => setSaved(true)}>Save</button>}
      />
      <div className="screen-body">
        <div style={{ marginBottom: 14 }}>
          <Segmented
            value={kind}
            onChange={setKind}
            options={[
              { value: 'hygiene', label: 'Dental Hygiene' },
              { value: 'med', label: 'Medication' },
            ]}
          />
        </div>

        {saved && (
          <div style={{ background: '#e5f8ee', color: '#1b6d46', padding: 12, borderRadius: 14, fontSize: 13, fontWeight: 700, marginBottom: 12 }}>
            Reminder saved to your Following Up schedule!
          </div>
        )}

        {kind === 'hygiene' ? (
          <div className="card">
            <h3 style={{ margin: '0 0 6px', fontSize: 17, color: '#1f8a4c' }}>Dental Hygiene Routine Reminder</h3>
            <p style={{ margin: '0 0 14px', fontSize: 13, color: 'var(--ink-2)' }}>
              How frequently do you want to brush & floss in a day?
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8, marginBottom: 18 }}>
              {(['once', 'twice', 'thrice'] as const).map((f) => (
                <button
                  key={f}
                  onClick={() => setFreq(f)}
                  style={{
                    padding: '10px 8px',
                    borderRadius: 12,
                    fontSize: 13,
                    fontWeight: 700,
                    textTransform: 'capitalize',
                    background: freq === f ? 'var(--ink)' : '#f3f7fc',
                    color: freq === f ? '#fff' : 'var(--ink-2)',
                  }}
                >
                  {f}
                </button>
              ))}
            </div>

            <strong style={{ display: 'block', fontSize: 13.5, marginBottom: 10 }}>We will remind you on:</strong>
            {times.map(([label, t]) => (
              <div key={label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0', borderBottom: '1px solid var(--line)' }}>
                <span style={{ fontSize: 14, color: 'var(--ink-2)' }}>{label}</span>
                <span style={{ padding: '6px 14px', borderRadius: 10, border: '1.5px solid var(--line)', fontWeight: 700 }}>{t}</span>
              </div>
            ))}
          </div>
        ) : (
          <div className="card">
            <h3 style={{ margin: '0 0 12px', fontSize: 17, color: 'var(--teal)' }}>Medication Reminder</h3>
            <label className="field-label" style={{ marginTop: 0 }}>Medicine name</label>
            <input
              value={medName}
              onChange={(e) => setMedName(e.target.value)}
              style={{ width: '100%', padding: '11px 13px', borderRadius: 12, border: '1.5px solid var(--line)', fontSize: 14 }}
            />
            <label className="field-label">Repeat every</label>
            <div className="tag-row">
              {['6 hour', '8 hour', '12 hour', 'Day'].map((r, i) => (
                <span key={r} className="tag" style={i === 1 ? { background: 'var(--primary)', color: '#fff' } : undefined}>{r}</span>
              ))}
            </div>
            <label className="field-label">Notify me</label>
            <div style={{ fontSize: 13.5, color: 'var(--ink-2)' }}>10 minutes before each dose</div>
          </div>
        )}

        <button className="btn btn-primary" style={{ marginTop: 16 }} onClick={() => setSaved(true)}>
          Save Reminder
        </button>
      </div>
    </>
  );
}
