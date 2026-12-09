import { useState } from 'react';
import {
  CalendarCheck2,
  ChevronDown,
  ChevronRight,
  MapPin,
  MessageSquare,
  Phone,
  SlidersHorizontal,
  ThumbsUp,
  Video,
  CheckCircle2,
} from 'lucide-react';
import { doctors, problems, reviews, Doctor } from '../../data';
import { Avatar, Segmented, Sheet, Stars, TopBar } from '../../components/ui';
import { NavFn } from './types';

export function AppointmentSetup({ go, onBack }: { go: NavFn; onBack: () => void }) {
  const [mode, setMode] = useState<'online' | 'inperson'>('online');
  const [selected, setSelected] = useState<string[]>(['dentures', 'fractured']);
  const [sheetOpen, setSheetOpen] = useState(false);
  const [brief, setBrief] = useState('Mild sensitivity on lower right molar when drinking cold water.');

  const toggleProblem = (k: string) => {
    setSelected((prev) => (prev.includes(k) ? prev.filter((x) => x !== k) : [...prev, k]));
  };

  const labelText =
    selected.length === 0
      ? 'Select your dental problem'
      : selected
          .map((k) => problems.find((p) => p.key === k)?.label)
          .filter(Boolean)
          .join(', ');

  return (
    <>
      <TopBar title="Appointment" onBack={onBack} right={<button className="text-btn" onClick={() => setSheetOpen(true)}>Help</button>} />
      <div className="screen-body">
        <div className="card" style={{ marginTop: 6 }}>
          <Segmented
            value={mode}
            onChange={setMode}
            options={[
              { value: 'online', label: 'Online visit' },
              { value: 'inperson', label: 'In-person' },
            ]}
          />

          <label className="field-label">Dental problems</label>
          <button className="select-box" onClick={() => setSheetOpen(true)}>
            <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{labelText}</span>
            <ChevronDown size={18} color="var(--muted)" />
          </button>

          <label className="field-label">Brief of problem (optional)</label>
          <textarea
            className="textarea"
            value={brief}
            onChange={(e) => setBrief(e.target.value)}
            placeholder="Describe your chief complaint or symptoms..."
          />

          <div style={{ marginTop: 18 }}>
            <button className="btn btn-primary" onClick={() => go('doctors')}>
              Continue
            </button>
          </div>
        </div>
      </div>

      {sheetOpen && (
        <Sheet onClose={() => setSheetOpen(false)}>
          <h3 style={{ margin: '0 0 4px', textAlign: 'center', fontSize: 17 }}>Problem type</h3>
          <p style={{ margin: 0, textAlign: 'center', fontSize: 12, color: 'var(--muted)' }}>
            Categories based on ADA MouthHealthy concerns
          </p>
          <div className="problem-grid">
            {problems.slice(0, 8).map((p) => (
              <button
                key={p.key}
                className={'prob-chip' + (selected.includes(p.key) ? ' on' : '')}
                onClick={() => toggleProblem(p.key)}
              >
                {p.label}
              </button>
            ))}
          </div>
          <button className="btn btn-primary" onClick={() => setSheetOpen(false)}>
            Done ({selected.length} selected)
          </button>
        </Sheet>
      )}
    </>
  );
}

export function DoctorsList({ go, onBack }: { go: NavFn; onBack: () => void }) {
  const [filter, setFilter] = useState<'all' | 'online' | 'nearest'>('all');
  const list = doctors
    .filter((d) => (filter === 'online' ? d.online : true))
    .slice()
    .sort((a, b) => (filter === 'nearest' ? parseFloat(a.distance) - parseFloat(b.distance) : b.rating - a.rating));

  return (
    <>
      <TopBar
        title="Online Doctors"
        tone="coral"
        onBack={onBack}
        right={
          <button
            className="icon-btn"
            onClick={() => setFilter((f) => (f === 'all' ? 'online' : f === 'online' ? 'nearest' : 'all'))}
            aria-label="Filter"
          >
            <SlidersHorizontal size={19} />
          </button>
        }
      />
      <div className="screen-body">
        <button className="emergency-pill" onClick={() => go('consult')}>
          <span className="online-dot" />
          Emergency visit with <strong>20</strong> online doctors
        </button>

        <div style={{ display: 'flex', gap: 7, marginBottom: 12 }}>
          {([
            ['all', 'Top rated'],
            ['online', 'Online now'],
            ['nearest', 'Nearest'],
          ] as const).map(([k, lbl]) => (
            <button
              key={k}
              onClick={() => setFilter(k)}
              style={{
                padding: '6px 12px',
                borderRadius: 999,
                fontSize: 12,
                fontWeight: 700,
                background: filter === k ? 'var(--primary)' : '#fff',
                color: filter === k ? '#fff' : 'var(--ink-2)',
                border: '1px solid var(--line)',
              }}
            >
              {lbl}
            </button>
          ))}
        </div>

        {list.map((d) => (
          <button key={d.id} className="doc-row" onClick={() => go('doctor', { doctorId: d.id })}>
            <Avatar src={d.avatar} size={54} radius={16} />
            <div className="doc-info">
              <h4>{d.name}</h4>
              <p>{d.title}</p>
              <div className="doc-meta">
                <span>{d.refers} Refer</span>
                <span className="star-txt">★ {d.rating}</span>
                <span>{d.distance}</span>
              </div>
            </div>
            <ChevronRight size={18} color="#d65d6a" />
          </button>
        ))}
      </div>
    </>
  );
}

export function DoctorProfile({ doctor, go, onBack }: { doctor: Doctor; go: NavFn; onBack: () => void }) {
  return (
    <>
      <TopBar title="Dentist Profile" onBack={onBack} />
      <div className="screen-body">
        <div className="card">
          <div style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
            <Avatar src={doctor.avatar} size={64} radius={20} ring />
            <div>
              <h3 style={{ margin: 0, fontSize: 16.5 }}>{doctor.name}</h3>
              <p style={{ margin: '3px 0 0', fontSize: 12, color: 'var(--muted)' }}>{doctor.degree}</p>
            </div>
          </div>

          <div className="doc-stats">
            <div>
              <strong><ThumbsUp size={13} style={{ display: 'inline', marginRight: 3 }} />{doctor.liked}%</strong>
              <span>Of {doctor.reviews} votes</span>
            </div>
            <div>
              <strong>{doctor.distance}</strong>
              <span>Distance</span>
            </div>
            <div>
              <strong>{doctor.years} yrs</strong>
              <span>Experience</span>
            </div>
          </div>

          <h4 style={{ margin: '0 0 6px', fontSize: 14 }}>Specialities</h4>
          <div className="tag-row">
            {doctor.specialities.map((s) => (
              <span key={s} className="tag">{s}</span>
            ))}
          </div>

          <h4 style={{ margin: '0 0 6px', fontSize: 14 }}>Services</h4>
          <div className="tag-row">
            {doctor.services.map((s) => (
              <span key={s} className="tag" style={{ background: '#f5f8fc' }}>{s}</span>
            ))}
          </div>

          <p style={{ margin: '10px 0 14px', fontSize: 13, lineHeight: 1.55, color: 'var(--ink-2)' }}>{doctor.about}</p>

          <div style={{ padding: '12px 0', borderTop: '1px solid var(--line)', borderBottom: '1px solid var(--line)', marginBottom: 14 }}>
            <strong style={{ fontSize: 14 }}>{doctor.clinic}</strong>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12.5, color: 'var(--muted)', marginTop: 4 }}>
              <MapPin size={14} /> {doctor.address}
            </div>
          </div>

          <button className="btn btn-primary" onClick={() => go('pick-time', { doctorId: doctor.id })}>
            Schedule a time
          </button>
        </div>

        <h4 style={{ margin: '18px 2px 10px', fontSize: 15 }}>Ratings & Reviews</h4>
        {reviews.map((r, i) => (
          <div key={i} className="review-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <strong>{r.title}</strong>
              <Stars value={r.rating} />
            </div>
            <span style={{ fontSize: 11, color: 'var(--muted)' }}>{r.name} · {r.when}</span>
            <p>{r.text}</p>
          </div>
        ))}
      </div>
    </>
  );
}

const days = [
  { label: 'Wed, 21 May', sub: 'Today · 8 open', slots: ['12:00', '12:30', '13:00', '13:30', '14:00', '14:30', '15:00', '15:30'] },
  { label: 'Thu, 22 May', sub: '6 open', slots: ['10:00', '10:30', '11:00', '14:00', '14:30', '16:00'] },
  { label: 'Fri, 23 May', sub: '0 open', slots: [] },
  { label: 'Sat, 24 May', sub: '5 open', slots: ['09:30', '10:00', '11:30', '13:00', '13:30'] },
];

export function PickTime({ doctor, go, onBack }: { doctor: Doctor; go: NavFn; onBack: () => void }) {
  const [dayIdx, setDayIdx] = useState(0);
  const [slot, setSlot] = useState<string | null>(null);
  const [method, setMethod] = useState<'inperson' | 'video' | 'text'>('inperson');
  const [step, setStep] = useState<'none' | 'confirm' | 'method' | 'done'>('none');

  const day = days[dayIdx];

  return (
    <>
      <TopBar title="Make an appointment" onBack={onBack} />
      <div className="screen-body">
        <div className="card" style={{ display: 'flex', gap: 12, alignItems: 'center', marginBottom: 14 }}>
          <Avatar src={doctor.avatar} size={50} radius={16} />
          <div>
            <strong style={{ fontSize: 15 }}>{doctor.name}</strong>
            <div style={{ fontSize: 12, color: 'var(--muted)' }}>{doctor.title}</div>
          </div>
        </div>

        <h4 style={{ margin: '0 0 6px', fontSize: 15, textAlign: 'center' }}>Pick a time (30-min intervals)</h4>
        <div className="date-strip">
          {days.map((d, i) => (
            <button key={d.label} className={'date-pill' + (dayIdx === i ? ' on' : '')} onClick={() => setDayIdx(i)}>
              <strong>{d.label}</strong>
              <span>{d.sub}</span>
            </button>
          ))}
        </div>

        {day.slots.length === 0 ? (
          <div className="card" style={{ textAlign: 'center', padding: 24 }}>
            <p style={{ margin: '0 0 14px', fontSize: 13.5, color: 'var(--ink-2)' }}>
              No appointments available on {day.label}. You can:
            </p>
            <button className="btn btn-primary" style={{ marginBottom: 10 }} onClick={() => setDayIdx(3)}>
              <Phone size={16} /> Call clinic
            </button>
            <div style={{ fontSize: 12, color: 'var(--muted)', margin: '8px 0' }}>OR pick nearest available</div>
            <button className="btn btn-soft" onClick={() => setDayIdx(3)}>
              Sat, 24 May · 5 available
            </button>
          </div>
        ) : (
          <div className="slot-grid">
            {day.slots.map((s) => (
              <button
                key={s}
                className={'slot-btn' + (slot === s ? ' on' : '')}
                onClick={() => {
                  setSlot(s);
                  setStep('confirm');
                }}
              >
                {s} <small>PM</small>
              </button>
            ))}
          </div>
        )}
      </div>

      {step === 'confirm' && slot && (
        <Sheet onClose={() => setStep('none')}>
          <h3 style={{ margin: '0 0 14px', textAlign: 'center', fontSize: 17 }}>Your appointment details</h3>
          <div style={{ background: '#f4f7fb', borderRadius: 16, padding: 14, marginBottom: 12 }}>
            <strong style={{ fontSize: 15 }}>{doctor.name}</strong>
            <div style={{ fontSize: 12, color: 'var(--muted)', marginBottom: 8 }}>{doctor.title}</div>
            <div style={{ fontSize: 20, fontWeight: 700, color: 'var(--primary)' }}>{slot} PM</div>
            <div style={{ fontSize: 13.5, fontWeight: 700, color: 'var(--primary)' }}>{day.label}</div>
          </div>

          <div style={{ background: '#f4f7fb', borderRadius: 16, padding: 14, marginBottom: 16 }}>
            <strong style={{ fontSize: 14 }}>
              {method === 'inperson' ? 'In-Person visit' : method === 'video' ? 'Video Session' : 'Text Conversation'}
            </strong>
            <div style={{ fontSize: 12.5, color: 'var(--ink-2)', marginTop: 4 }}>
              {method === 'inperson' ? `${doctor.address} · ${doctor.phone}` : 'Automated secure room opens 5 minutes before your slot.'}
            </div>
          </div>

          <button className="btn btn-primary" style={{ marginBottom: 9 }} onClick={() => setStep('done')}>
            Reserve this time
          </button>
          <button className="btn btn-outline" onClick={() => setStep('method')}>
            Change contact method
          </button>
        </Sheet>
      )}

      {step === 'method' && (
        <Sheet onClose={() => setStep('confirm')}>
          <h3 style={{ margin: '0 0 14px', textAlign: 'center', fontSize: 17 }}>Contact method</h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 12 }}>
            <button
              className="card"
              style={{ textAlign: 'center', border: method === 'video' ? '2px solid var(--primary)' : '1.5px solid var(--line)', boxShadow: 'none' }}
              onClick={() => { setMethod('video'); setStep('confirm'); }}
            >
              <Video size={24} color="var(--primary)" style={{ margin: '0 auto 8px' }} />
              <strong style={{ display: 'block', fontSize: 14 }}>Video Session</strong>
              <span style={{ fontSize: 11.5, color: 'var(--muted)' }}>HD call + recording</span>
            </button>
            <button
              className="card"
              style={{ textAlign: 'center', border: method === 'text' ? '2px solid var(--primary)' : '1.5px solid var(--line)', boxShadow: 'none' }}
              onClick={() => { setMethod('text'); setStep('confirm'); }}
            >
              <MessageSquare size={24} color="var(--primary)" style={{ margin: '0 auto 8px' }} />
              <strong style={{ display: 'block', fontSize: 14 }}>Text Chat</strong>
              <span style={{ fontSize: 11.5, color: 'var(--muted)' }}>Direct messaging</span>
            </button>
          </div>
          <button
            className="btn btn-outline"
            onClick={() => { setMethod('inperson'); setStep('confirm'); }}
          >
            In-person clinic visit
          </button>
        </Sheet>
      )}

      {step === 'done' && (
        <Sheet onClose={() => { setStep('none'); go('timeline'); }}>
          <div style={{ textAlign: 'center', padding: '6px 0 14px' }}>
            <CheckCircle2 size={46} color="var(--green)" style={{ margin: '0 auto 8px' }} />
            <h3 style={{ margin: 0, fontSize: 20 }}>Congrats!</h3>
            <p style={{ margin: '6px 0 0', fontSize: 13, color: 'var(--ink-2)', lineHeight: 1.5 }}>
              Your reservation was successfully made. Make sure you are ready 5 minutes before the session.
            </p>
          </div>

          <div style={{ background: '#f4f7fb', borderRadius: 16, padding: 14, fontSize: 13, display: 'grid', gap: 6, marginBottom: 14 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--muted)' }}>Date</span>
              <strong style={{ color: 'var(--primary)' }}>{day.label}</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--muted)' }}>Time</span>
              <strong style={{ color: 'var(--primary)' }}>{slot} PM</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--muted)' }}>Mode</span>
              <strong>{method === 'inperson' ? 'In-Person' : method === 'video' ? 'Video Call' : 'Text Chat'}</strong>
            </div>
          </div>

          <button className="btn btn-primary" style={{ marginBottom: 9 }} onClick={() => go('timeline')}>
            <CalendarCheck2 size={17} /> View in Timeline
          </button>
          <button className="btn btn-outline" onClick={() => go('profile')}>
            Update Dental Profile
          </button>
        </Sheet>
      )}
    </>
  );
}
