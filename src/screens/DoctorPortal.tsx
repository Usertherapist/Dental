import { useState } from 'react';
import {
  BookOpen,
  Calendar,
  Home,
  MessageSquare,
  Plus,
  Search,
  Settings,
  Users,
  X,
  Wifi,
} from 'lucide-react';
import { communityCases, doctorPatients, doctors } from '../data';
import { Avatar, Cover } from '../components/ui';

type DocTab = 'profile' | 'patients' | 'scheduler' | 'hub';

const capsules = [
  { day: 'MON', slots: [['08:00', '16:00']] },
  { day: 'TUE', slots: [['10:00', '12:00'], ['14:00', '16:30']] },
  { day: 'WED', slots: [['06:00', '16:00']] },
  { day: 'THU', slots: [['07:00', '14:00']] },
  { day: 'FRI', slots: [] },
  { day: 'SAT', slots: [['08:00', '16:00']] },
  { day: 'SUN', slots: [['08:00', '16:00']] },
];

export function DoctorPortal() {
  const me = doctors[0];
  const [tab, setTab] = useState<DocTab>('profile');
  const [apptTab, setApptTab] = useState<'recent' | 'next'>('recent');
  const [services, setServices] = useState<string[]>(me.services);
  const [newSvc, setNewSvc] = useState('');
  const [bio, setBio] = useState(me.about);
  const [saved, setSaved] = useState(false);
  const [patientQuery, setPatientQuery] = useState('');

  const addService = () => {
    const v = newSvc.trim();
    if (!v || services.includes(v)) return;
    setServices((s) => [...s, v]);
    setNewSvc('');
  };

  const filteredPatients = doctorPatients.filter(
    (p) =>
      p.name.toLowerCase().includes(patientQuery.toLowerCase()) ||
      p.treatment.toLowerCase().includes(patientQuery.toLowerCase()) ||
      p.clinic.toLowerCase().includes(patientQuery.toLowerCase()),
  );

  return (
    <div className="tablet-frame">
      <div className="tablet-shell">
        <nav className="doc-nav" aria-label="Doctor navigation">
          <button className={tab === 'profile' ? 'on' : ''} onClick={() => setTab('profile')}>
            <Home size={19} /> Home
          </button>
          <button className={tab === 'patients' ? 'on' : ''} onClick={() => setTab('patients')}>
            <Users size={19} /> Patients
          </button>
          <button className={tab === 'scheduler' ? 'on' : ''} onClick={() => setTab('scheduler')}>
            <Calendar size={19} /> Schedule
          </button>
          <button className={tab === 'hub' ? 'on' : ''} onClick={() => setTab('hub')}>
            <BookOpen size={19} /> 724 Hub
          </button>
          <button onClick={() => setTab('profile')}>
            <Settings size={19} /> Setting
          </button>
        </nav>

        <aside className="doc-sidebar">
          <div className="doc-brand">
            <span style={{ width: 32, height: 32, borderRadius: 10, background: 'var(--primary)', color: '#fff', display: 'grid', placeItems: 'center' }}>
              <Wifi size={16} />
            </span>
            <span>724 Dental monitoring</span>
          </div>

          <div className="doc-me">
            <Avatar src={me.avatar} size={46} radius={13} />
            <div>
              <strong>{me.name}</strong>
              <span>Professional Orthodontist</span>
            </div>
          </div>

          <div className="appt-tabs">
            <button className={apptTab === 'recent' ? 'on' : ''} onClick={() => setApptTab('recent')}>
              Recent Appointments
            </button>
            <button className={apptTab === 'next' ? 'on' : ''} onClick={() => setApptTab('next')}>
              Next
            </button>
          </div>

          {(apptTab === 'recent' ? doctorPatients.slice(0, 3) : doctorPatients.slice(3, 6)).map((p) => (
            <div key={p.name} className="mini-appt">
              <Avatar src={p.avatar} size={42} radius={12} />
              <div style={{ minWidth: 0 }}>
                <strong>{p.name}</strong>
                <span>{p.treatment}</span>
                <small>{p.next === '—' ? 'Thursday, Jul 2 · 14:30' : p.next}</small>
              </div>
            </div>
          ))}
        </aside>

        <main className="doc-main">
          <div className="kpi-grid">
            <div className="kpi">
              <small>Active Profile</small>
              <strong>{me.liked}%</strong>
              <span>Liked by patients</span>
            </div>
            <div className="kpi">
              <small>Appointments</small>
              <strong>124</strong>
              <span>Equals to 62 hours</span>
            </div>
            <div className="kpi">
              <small>Articles & Cases</small>
              <strong>45</strong>
              <span>Reading time: 980 hrs</span>
            </div>
            <div className="kpi">
              <small>Rate & Review</small>
              <strong>{me.rating} ★</strong>
              <span>Total reviews: {me.reviews}</span>
            </div>
          </div>

          {tab === 'profile' && (
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
                <h2 style={{ margin: 0, fontSize: 18 }}>Dentist Profile & Services</h2>
                {saved && <span style={{ fontSize: 12.5, color: 'var(--green)', fontWeight: 700 }}>Changes saved ✓</span>}
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginBottom: 16 }}>
                <div>
                  <label className="field-label" style={{ marginTop: 0 }}>Full Name</label>
                  <input defaultValue={me.name} style={{ width: '100%', padding: '10px 12px', borderRadius: 12, border: '1.5px solid var(--line)' }} />
                </div>
                <div>
                  <label className="field-label" style={{ marginTop: 0 }}>Clinic Address</label>
                  <input defaultValue={me.address} style={{ width: '100%', padding: '10px 12px', borderRadius: 12, border: '1.5px solid var(--line)' }} />
                </div>
              </div>

              <label className="field-label" style={{ marginTop: 0 }}>Introduction</label>
              <textarea
                className="textarea"
                style={{ minHeight: 82 }}
                value={bio}
                onChange={(e) => setBio(e.target.value)}
              />

              <label className="field-label">Services</label>
              <div className="chip-list">
                {services.map((s) => (
                  <span key={s} className="service-chip">
                    {s}
                    <button onClick={() => setServices((prev) => prev.filter((x) => x !== s))} aria-label={`Remove ${s}`}>
                      <X size={13} />
                    </button>
                  </span>
                ))}
                <div style={{ display: 'inline-flex', gap: 6 }}>
                  <input
                    value={newSvc}
                    onChange={(e) => setNewSvc(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && addService()}
                    placeholder="Add service..."
                    style={{ width: 130, padding: '6px 10px', borderRadius: 10, border: '1px solid var(--line)', fontSize: 12.5 }}
                  />
                  <button className="btn btn-soft btn-sm" onClick={addService}>
                    <Plus size={14} /> Add
                  </button>
                </div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, marginTop: 22 }}>
                <button className="btn btn-outline btn-sm" onClick={() => setSaved(false)}>Cancel</button>
                <button className="btn btn-primary btn-sm" onClick={() => setSaved(true)}>Save Changes</button>
              </div>
            </div>
          )}

          {tab === 'patients' && (
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, marginBottom: 14 }}>
                <h2 style={{ margin: 0, fontSize: 18 }}>My Patients ({filteredPatients.length})</h2>
                <div style={{ display: 'flex', alignItems: 'center', gap: 7, border: '1px solid var(--line)', borderRadius: 12, padding: '7px 12px', width: 250 }}>
                  <Search size={15} color="var(--muted)" />
                  <input
                    value={patientQuery}
                    onChange={(e) => setPatientQuery(e.target.value)}
                    placeholder="Filter by name, clinic, treatment..."
                    style={{ border: 0, outline: 0, width: '100%', fontSize: 12.5 }}
                  />
                </div>
              </div>

              <div style={{ display: 'grid', gap: 10 }}>
                {filteredPatients.map((p) => (
                  <div
                    key={p.name}
                    style={{
                      display: 'grid',
                      gridTemplateColumns: '44px 1.4fr 1fr 1fr auto',
                      alignItems: 'center',
                      gap: 12,
                      padding: '11px 14px',
                      borderRadius: 14,
                      border: '1px solid var(--line)',
                    }}
                  >
                    <Avatar src={p.avatar} size={40} radius={12} />
                    <div>
                      <strong style={{ display: 'block', fontSize: 14 }}>{p.name}</strong>
                      <span style={{ fontSize: 11.5, color: 'var(--muted)' }}>{p.clinic}</span>
                    </div>
                    <span className="tag" style={{ justifySelf: 'start' }}>{p.treatment}</span>
                    <span style={{ fontSize: 12, color: 'var(--ink-2)' }}>{p.next}</span>
                    <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--primary)' }}>{p.visits} visits</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === 'scheduler' && (
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <h2 style={{ margin: 0, fontSize: 18 }}>Time Capsule Scheduler</h2>
                  <p style={{ margin: '4px 0 0', fontSize: 12.5, color: 'var(--muted)' }}>
                    30-minute consultation blocks · Jun 15 – Jun 21
                  </p>
                </div>
                <span className="tag">Week View</span>
              </div>

              <div className="capsule-grid">
                {capsules.map((c) => (
                  <div key={c.day} className="cap-col">
                    <div className="cap-bar">
                      {c.slots.length === 0 ? (
                        <span style={{ fontSize: 11, color: 'var(--muted)' }}>Off</span>
                      ) : (
                        c.slots.map(([s, e], i) => (
                          <div key={i} className="cap-slot">
                            <span>{s}</span>
                            <span>{e}</span>
                          </div>
                        ))
                      )}
                    </div>
                    <label>{c.day}</label>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === 'hub' && (
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
                <div>
                  <h2 style={{ margin: 0, fontSize: 18 }}>724Dentist Knowledge Hub</h2>
                  <p style={{ margin: '3px 0 0', fontSize: 12.5, color: 'var(--muted)' }}>
                    Peer case sharing & clinical discussion across member dentists
                  </p>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14 }}>
                {communityCases.map((c) => (
                  <div key={c.id} style={{ border: '1px solid var(--line)', borderRadius: 16, overflow: 'hidden' }}>
                    <div style={{ height: 112 }}>
                      <Cover kind={c.img} />
                    </div>
                    <div style={{ padding: 12 }}>
                      <span className="tag" style={{ padding: '2px 8px', fontSize: 10.5 }}>{c.tag}</span>
                      <h4 style={{ margin: '7px 0 8px', fontSize: 13.5, lineHeight: 1.35 }}>{c.title}</h4>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 11.5, color: 'var(--muted)' }}>
                        <span>{c.by}</span>
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                          <MessageSquare size={12} /> {c.replies}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
