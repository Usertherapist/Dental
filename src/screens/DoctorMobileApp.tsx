import { useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  BookOpen,
  Building2,
  Calendar,
  ChevronLeft,
  ChevronRight,
  CreditCard,
  FileText,
  Image as ImageIcon,
  Menu,
  Monitor,
  MoreHorizontal,
  Plus,
  Search,
  Settings,
  Trash2,
  Type,
  User,
  Users,
} from 'lucide-react';
import { doctorPatients, doctors } from '../data';
import { Avatar, Segmented, Sheet, StatusBar, TopBar, XrayArt } from '../components/ui';
import { ScreenStage } from '../components/Motion';

export type DoctorMobRoute =
  | 'login'
  | 'home'
  | 'timeline'
  | 'schedule'
  | 'add-capsule'
  | 'blog'
  | 'blog-editor'
  | 'patients'
  | 'profile';

type BlogBlock = { id: string; kind: 'title' | 'text' | 'image'; content: string };

const initialCapsules = [
  {
    range: '23 January - 30 January',
    type: 'weekly',
    days: [
      { d: 'MON', slots: [['08:00', '16:00']] },
      { d: 'TUE', slots: [['11:00', '20:00']] },
      { d: 'WED', slots: [] },
      { d: 'THU', slots: [['11:00', '20:00']] },
      { d: 'FRI', slots: [['11:00', '15:00']] },
      { d: 'SAT', slots: [['17:00', '22:00']] },
      { d: 'SUN', slots: [] },
    ],
  },
  {
    range: '30 January - 30 February',
    type: 'monthly',
    days: [
      { d: 'MON', slots: [['11:00', '20:00']] },
      { d: 'TUE', slots: [['11:00', '20:00']] },
      { d: 'WED', slots: [['11:00', '20:00']] },
      { d: 'THU', slots: [['11:00', '20:00']] },
      { d: 'FRI', slots: [['11:00', '15:00']] },
      { d: 'SAT', slots: [['17:00', '22:00']] },
      { d: 'SUN', slots: [] },
    ],
  },
];

const docArticles = [
  { id: 'a1', title: 'Becoming fearless: My path to pediatric dentistry', status: 'Review queue...', tone: 'warn', ago: '2 Days Ago' },
  { id: 'a2', title: 'Early orthodontic screening for ages 7–9', status: 'Deported', tone: 'bad', ago: '2 Days Ago' },
  { id: 'a3', title: 'Home 3D intraoral scanning accuracy in aligner care', status: 'Published', tone: 'ok', ago: '2 Days Ago' },
  { id: 'a4', title: 'Managing dentin hypersensitivity conservatively', status: 'Review queue...', tone: 'warn', ago: '4 Days Ago' },
];

export function DoctorMobileApp({
  route,
  setRoute,
  onSwitchToPatient,
}: {
  route: DoctorMobRoute;
  setRoute: (r: DoctorMobRoute) => void;
  onSwitchToPatient: () => void;
}) {
  const me = doctors[0];
  const [drawerOpen, setDrawerOpen] = useState(false);

  // Blog editor state
  const [blogTab, setBlogTab] = useState<'my' | 'all'>('my');
  const [articleTitle, setArticleTitle] = useState('Becoming fearless: My path to pediatric dentistry');
  const [blocks, setBlocks] = useState<BlogBlock[]>([
    { id: 'b1', kind: 'title', content: 'Title 1' },
    { id: 'b2', kind: 'text', content: 'Early, gentle dental visits help young patients build lifelong confidence and prevent avoidable anxiety during routine check-ups.' },
    { id: 'b3', kind: 'image', content: '20200914-32BH.jpeg' },
  ]);
  const [addItemOpen, setAddItemOpen] = useState(false);

  // Schedule / Time Capsule state
  const [month, setMonth] = useState('June');
  const [capPeriod, setCapPeriod] = useState<'monthly' | 'weekly'>('weekly');
  const [capDays, setCapDays] = useState<string[]>(['MON', 'TUE']);
  const [capStart, setCapStart] = useState('08:00');
  const [capEnd, setCapEnd] = useState('14:00');
  const [capDur, setCapDur] = useState('30 min');
  const [durSheet, setDurSheet] = useState(false);
  const [hasBreak, setHasBreak] = useState(true);

  // Profile wallet state
  const [showWallet, setShowWallet] = useState(false);
  const [pwdSheet, setPwdSheet] = useState(false);
  const [patientQ, setPatientQ] = useState('');

  const moveBlock = (idx: number, dir: -1 | 1) => {
    const next = idx + dir;
    if (next < 0 || next >= blocks.length) return;
    const copy = blocks.slice();
    [copy[idx], copy[next]] = [copy[next], copy[idx]];
    setBlocks(copy);
  };

  const addBlock = (kind: BlogBlock['kind']) => {
    setBlocks((b) => [
      ...b,
      {
        id: String(Date.now()),
        kind,
        content: kind === 'title' ? 'New Section Title' : kind === 'text' ? 'Write clinical explanation or patient advice here...' : 'panoramic-scan.jpeg',
      },
    ]);
    setAddItemOpen(false);
  };

  return (
    <div className="phone-frame">
      <div className="phone-notch" />
      <div className="phone-screen">
        <StatusBar />

        <ScreenStage animKey={route}>
        {route === 'login' && (
          <div className="dental-pattern" style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 20px' }}>
              <div><strong style={{ fontSize: 21 }}>Log in</strong> <span style={{ fontSize: 13, color: 'var(--muted)' }}>or Register</span></div>
              <button style={{ fontSize: 13, fontWeight: 700, color: 'var(--sage)' }} onClick={onSwitchToPatient}>I&apos;m not Doctor</button>
            </div>
            <div className="auth-hero-wrap">
              <div className="auth-visual">
                <div className="auth-visual-media" style={{ background: '#0e1726' }}>
                  <XrayArt />
                  <span className="auth-pill-float" style={{ color: 'var(--forest)' }}>Doctor Portal</span>
                  <div className="auth-visual-cap">
                    <strong>724Dentist Clinical Suite</strong>
                    <span>Time Capsules, 3D patient records &amp; peer case sharing</span>
                  </div>
                </div>
              </div>
            </div>
            <div style={{ background: '#fff', borderTopLeftRadius: 30, borderTopRightRadius: 30, padding: '22px 20px 28px', boxShadow: '0 -10px 30px rgba(0,0,0,0.06)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
                <strong style={{ fontSize: 15 }}>Enter login info</strong>
                <span style={{ fontSize: 11.5, color: 'var(--primary)', border: '1px solid #cbd9db', padding: '4px 10px', borderRadius: 999 }}>Use phone instead</span>
              </div>
              <div style={{ display: 'grid', gap: 10 }}>
                <input className="input-pill" defaultValue="dr.abolghasemi@724dental.ca" placeholder="email address" />
                <input className="input-pill" type="password" defaultValue="••••••••" placeholder="Password" />
              </div>
              <button className="btn btn-primary" style={{ marginTop: 14 }} onClick={() => setRoute('home')}>continue</button>
            </div>
          </div>
        )}

        {route === 'home' && (
          <div className="screen-body" style={{ paddingTop: 6 }}>
            <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
              <button className="icon-btn" onClick={() => setDrawerOpen(true)} aria-label="Menu"><Menu size={20} /></button>
            </div>
            <div className="home-hero" style={{ paddingTop: 4 }}>
              <h2>Dental Care</h2>
              <p>today is Sun, Jun 13 · Doctor Mode</p>
            </div>

            <div className="card" style={{ marginBottom: 14 }}>
              <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                <Avatar src={me.avatar} size={56} radius={16} />
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <strong style={{ fontSize: 16 }}>{me.short}</strong>
                    <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--sage)' }}>CAD 124</span>
                  </div>
                  <div style={{ display: 'flex', gap: 14, marginTop: 8, alignItems: 'center' }}>
                    <span style={{ background: '#fff7e0', color: '#c48a10', padding: '4px 8px', borderRadius: 10, fontSize: 12, fontWeight: 700 }}>★ {me.rating}</span>
                    <div style={{ fontSize: 11.5, color: 'var(--muted)' }}><strong style={{ display: 'block', color: 'var(--ink)', fontSize: 14 }}>87</strong>patients</div>
                    <div style={{ fontSize: 11.5, color: 'var(--muted)' }}><strong style={{ display: 'block', color: 'var(--ink)', fontSize: 14 }}>2467</strong>Hours</div>
                    <button style={{ marginLeft: 'auto', fontSize: 12, fontWeight: 700, color: 'var(--primary)' }} onClick={() => setRoute('profile')}>
                      view profile
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="timeline-mini">
              <div className="tm-head">
                <div>
                  <strong style={{ fontSize: 16 }}>Timeline</strong>
                  <span style={{ fontSize: 11.5, color: 'var(--muted)', marginLeft: 7 }}>Appointment &amp; times</span>
                </div>
                <span style={{ fontSize: 11.5, fontWeight: 700, color: 'var(--coral)' }}>7 task today</span>
              </div>
              <div className="tm-row">
                <button className="tm-tile now" onClick={() => setRoute('timeline')}>
                  <span className="tm-badge">now</span>
                  <strong style={{ fontSize: 12 }}>9:30 am</strong>
                </button>
                <button className="tm-tile next" onClick={() => setRoute('timeline')}>
                  <span className="tm-badge soft">next</span>
                  <strong style={{ fontSize: 12 }}>10 am</strong>
                </button>
                <div style={{ flex: 1, display: 'flex', justifyContent: 'flex-end' }}>
                  <button className="btn btn-outline btn-sm" onClick={() => setRoute('timeline')}>Show all</button>
                </div>
              </div>
            </div>

            <div className="home-grid">
              <button className="home-tile cta" onClick={() => setRoute('patients')}>
                <div className="tile-top"><Users size={24} /></div>
                <div><strong>Patients</strong><span>&amp; prescriptions</span></div>
              </button>
              <button className="home-tile cta" onClick={() => setRoute('blog')}>
                <div className="tile-top"><BookOpen size={24} /></div>
                <div><strong>Blog</strong><span>&amp; articles</span></div>
              </button>
            </div>
          </div>
        )}

        {route === 'timeline' && (
          <>
            <TopBar
              title="Timeline"
              onBack={() => setRoute('home')}
              right={<button className="text-btn" onClick={() => setRoute('schedule')}>schedule</button>}
            />
            <div className="screen-body">
              <div className="month-strip">
                {['June', 'July', 'August', 'September'].map((m) => (
                  <button key={m} className={'month-pill' + (month === m ? ' on' : '')} onClick={() => setMonth(m)}>{m}</button>
                ))}
              </div>
              {[
                { day: '25', t: '14:00-15:00', name: 'Maria Scott', kind: 'Online Appointment', online: true },
                { day: '25', t: '19:30-20:00', name: 'Dolci Holliday James', kind: 'In-person Appointment', online: false },
                { day: '26', t: '14:00-15:00', name: 'Emad Ebrahimi', kind: 'Online Appointment', online: true },
                { day: '26', t: '19:30-20:00', name: 'Hannah Kim', kind: 'In-person Appointment', online: false },
                { day: '27', t: '14:00-15:00', name: 'Sofia Rossi', kind: 'Online Appointment', online: true },
              ].map((a, i) => (
                <div key={i} className="vtl-row">
                  <div className="vtl-day">
                    <div className="vtl-day-circle">{a.day}</div>
                    <span>Jun</span>
                  </div>
                  <div className="vtl-card pale">
                    <span className="vtl-ic">{a.online ? <Monitor size={18} /> : <Building2 size={18} />}</span>
                    <div className="vtl-body">
                      <strong>{a.t}</strong>
                      <span>{a.name}</span>
                      <small style={{ color: 'var(--sage)' }}>{a.kind}</small>
                    </div>
                    <MoreHorizontal size={18} color="var(--sage)" />
                  </div>
                </div>
              ))}
              <button className="btn btn-soft" style={{ marginTop: 10 }} onClick={() => setRoute('schedule')}>
                <Calendar size={16} /> Manage Time Capsules
              </button>
            </div>
          </>
        )}

        {route === 'schedule' && (
          <>
            <TopBar title="Schedule" onBack={() => setRoute('timeline')} />
            <div className="screen-body">
              {initialCapsules.map((cap, i) => (
                <div key={i} className="card" style={{ marginBottom: 14 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                    <strong style={{ fontSize: 13.5 }}>{cap.range}</strong>
                    <span className="tag" style={{ fontSize: 10.5 }}>{cap.type}</span>
                  </div>
                  <div className="cap-grid-mob">
                    {cap.days.map((col) => (
                      <div key={col.d} className="cap-col-mob">
                        <div className="cap-track">
                          {col.slots.map(([s, e], k) => (
                            <div key={k} className="cap-fill">
                              <span>{s}</span>
                              <span>{e}</span>
                            </div>
                          ))}
                        </div>
                        <label>{col.d}</label>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
              <button className="fab-pill" onClick={() => setRoute('add-capsule')}>
                Add a time capsule <Plus size={16} />
              </button>
            </div>
          </>
        )}

        {route === 'add-capsule' && (
          <>
            <TopBar title="Schedule" onBack={() => setRoute('schedule')} />
            <div className="screen-body">
              <Segmented
                value={capPeriod}
                onChange={setCapPeriod}
                options={[
                  { value: 'monthly', label: 'monthly' },
                  { value: 'weekly', label: 'weekly' },
                ]}
              />
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', margin: '12px 0 4px', fontSize: 13, fontWeight: 700, color: 'var(--sage)' }}>
                <span>23 January - 30 January</span>
                <span>Tap days to toggle</span>
              </div>

              <div className="cap-grid-mob">
                {['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'].map((d) => {
                  const on = capDays.includes(d);
                  return (
                    <button
                      key={d}
                      className="cap-col-mob"
                      onClick={() => setCapDays((prev) => (prev.includes(d) ? prev.filter((x) => x !== d) : [...prev, d]))}
                    >
                      <div className="cap-track" style={{ border: on ? '1.5px solid #79df6c' : '1px solid var(--line)' }}>
                        {on ? (
                          <div className="cap-fill">
                            <span>{capStart}</span>
                            <span>{capEnd}</span>
                          </div>
                        ) : (
                          <Plus size={14} color="var(--muted)" style={{ margin: 'auto' }} />
                        )}
                      </div>
                      <label>{d}</label>
                    </button>
                  );
                })}
              </div>

              <div className="card" style={{ marginTop: 12, display: 'grid', gap: 10 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: 13, color: 'var(--ink-2)' }}>Start time</span>
                  <input value={capStart} onChange={(e) => setCapStart(e.target.value)} style={{ width: 96, textAlign: 'center', padding: '6px 10px', borderRadius: 10, border: '1px solid var(--line)', fontWeight: 700 }} />
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: 13, color: 'var(--ink-2)' }}>End time</span>
                  <input value={capEnd} onChange={(e) => setCapEnd(e.target.value)} style={{ width: 96, textAlign: 'center', padding: '6px 10px', borderRadius: 10, border: '1px solid var(--line)', fontWeight: 700 }} />
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: 13, color: 'var(--ink-2)' }}>Duration</span>
                  <button
                    onClick={() => setDurSheet(true)}
                    style={{ width: 96, textAlign: 'center', padding: '6px 10px', borderRadius: 10, border: '1px solid var(--line)', fontWeight: 700, background: '#f5fbfa' }}
                  >
                    {capDur}
                  </button>
                </div>
                <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12.5, color: 'var(--ink-2)', paddingTop: 6, borderTop: '1px solid var(--line)' }}>
                  <input type="checkbox" checked={hasBreak} onChange={(e) => setHasBreak(e.target.checked)} />
                  Break from <strong>09:00</strong> to <strong>10:00</strong>
                </label>
              </div>

              <button className="btn btn-primary" style={{ marginTop: 16 }} onClick={() => setRoute('schedule')}>
                Add
              </button>
            </div>

            {durSheet && (
              <Sheet onClose={() => setDurSheet(false)}>
                <h3 style={{ margin: '0 0 4px', textAlign: 'center', fontSize: 16 }}>Duration</h3>
                <p style={{ margin: '0 0 12px', textAlign: 'center', fontSize: 12, color: 'var(--muted)' }}>Select duration for any appointment at this plan</p>
                <div className="problem-grid">
                  {['30 min', '1 hour', '01:30"', '2 hour'].map((d) => (
                    <button key={d} className={'prob-chip' + (capDur === d ? ' on' : '')} onClick={() => { setCapDur(d); setDurSheet(false); }}>
                      {d}
                    </button>
                  ))}
                </div>
                <button className="btn btn-outline" onClick={() => setDurSheet(false)}>close</button>
              </Sheet>
            )}
          </>
        )}

        {route === 'blog' && (
          <>
            <TopBar title="Blog" onBack={() => setRoute('home')} />
            <div className="screen-body">
              <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
                <button
                  onClick={() => setBlogTab('my')}
                  style={{
                    padding: '7px 14px',
                    borderRadius: 999,
                    fontSize: 12.5,
                    fontWeight: 700,
                    background: blogTab === 'my' ? '#dbe9f8' : '#fff',
                    color: 'var(--primary)',
                    border: '1px solid #cbd9db',
                  }}
                >
                  My Articles
                </button>
                <button
                  onClick={() => setBlogTab('all')}
                  style={{
                    padding: '7px 14px',
                    borderRadius: 999,
                    fontSize: 12.5,
                    fontWeight: 700,
                    background: blogTab === 'all' ? '#dbe9f8' : '#fff',
                    color: 'var(--primary)',
                    border: '1px solid #cbd9db',
                  }}
                >
                  All Articles
                </button>
              </div>

              {docArticles.map((a) => (
                <div
                  key={a.id}
                  onClick={() => setRoute('blog-editor')}
                  style={{
                    background: '#eaf5f4',
                    borderRadius: 18,
                    padding: 14,
                    marginBottom: 10,
                    cursor: 'pointer',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
                    <strong style={{ fontSize: 14, color: 'var(--forest)', lineHeight: 1.35 }}>{a.title}</strong>
                    <MoreHorizontal size={18} color="var(--sage)" style={{ flexShrink: 0 }} />
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 10 }}>
                    <span style={{ fontSize: 11.5, color: 'var(--muted)' }}>{a.ago}</span>
                    <span
                      style={{
                        fontSize: 11,
                        fontWeight: 700,
                        padding: '3px 9px',
                        borderRadius: 999,
                        background: a.tone === 'ok' ? '#cfe9e6' : a.tone === 'bad' ? '#f8d5da' : '#f7ebcc',
                        color: a.tone === 'ok' ? 'var(--forest)' : a.tone === 'bad' ? '#a62e3d' : '#8b6a15',
                      }}
                    >
                      {a.status}
                    </span>
                  </div>
                </div>
              ))}

              <button className="fab-pill" onClick={() => setRoute('blog-editor')}>
                New post <Plus size={16} />
              </button>
            </div>
          </>
        )}

        {route === 'blog-editor' && (
          <>
            <TopBar
              title="Blog"
              onBack={() => setRoute('blog')}
              right={<button className="text-btn" onClick={() => setRoute('blog')}>Save</button>}
            />
            <div className="screen-body">
              <label className="field-label" style={{ marginTop: 0 }}>Title</label>
              <input className="input-pill" value={articleTitle} onChange={(e) => setArticleTitle(e.target.value)} />

              <button className="btn btn-forest" style={{ margin: '12px 0 8px' }} onClick={() => setAddItemOpen(true)}>
                Add item <Plus size={16} />
              </button>
              <div style={{ textAlign: 'center', fontSize: 11.5, color: 'var(--muted)', marginBottom: 12 }}>
                Reorder blocks or remove items
              </div>

              {blocks.map((b, idx) => (
                <div key={b.id} className="card" style={{ marginBottom: 10, padding: 12 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                    <span className="tag" style={{ fontSize: 10.5, textTransform: 'capitalize' }}>{b.kind}</span>
                    <div style={{ display: 'flex', gap: 4 }}>
                      <button className="icon-btn" style={{ width: 28, height: 28 }} onClick={() => moveBlock(idx, -1)} aria-label="Move up"><ArrowUp size={14} /></button>
                      <button className="icon-btn" style={{ width: 28, height: 28 }} onClick={() => moveBlock(idx, 1)} aria-label="Move down"><ArrowDown size={14} /></button>
                      <button className="icon-btn" style={{ width: 28, height: 28 }} onClick={() => setBlocks((arr) => arr.filter((x) => x.id !== b.id))} aria-label="Delete"><Trash2 size={14} color="var(--coral)" /></button>
                    </div>
                  </div>
                  {b.kind === 'image' ? (
                    <div style={{ borderRadius: 12, overflow: 'hidden', height: 110 }}>
                      <XrayArt />
                    </div>
                  ) : (
                    <div style={{ fontSize: b.kind === 'title' ? 15 : 12.5, fontWeight: b.kind === 'title' ? 700 : 400, color: 'var(--ink-2)', lineHeight: 1.5 }}>
                      {b.content}
                    </div>
                  )}
                </div>
              ))}
            </div>

            {addItemOpen && (
              <Sheet onClose={() => setAddItemOpen(false)}>
                <h3 style={{ margin: '0 0 12px', textAlign: 'center', fontSize: 16 }}>Add item</h3>
                <button className="menu-row" onClick={() => addBlock('title')}>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}><Type size={17} color="var(--forest)" /> Add title</span>
                </button>
                <button className="menu-row" onClick={() => addBlock('text')}>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}><FileText size={17} color="var(--forest)" /> Add text</span>
                </button>
                <button className="menu-row" onClick={() => addBlock('image')}>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}><ImageIcon size={17} color="var(--forest)" /> Add image</span>
                </button>
                <button className="btn btn-outline" style={{ marginTop: 6 }} onClick={() => setAddItemOpen(false)}>close</button>
              </Sheet>
            )}
          </>
        )}

        {route === 'patients' && (
          <>
            <TopBar title="Patients & Rx" onBack={() => setRoute('home')} />
            <div className="screen-body">
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, background: '#fff', borderRadius: 14, padding: '10px 13px', border: '1px solid var(--line)', marginBottom: 12 }}>
                <Search size={16} color="var(--muted)" />
                <input value={patientQ} onChange={(e) => setPatientQ(e.target.value)} placeholder="Search patient or treatment..." style={{ border: 0, outline: 0, width: '100%', fontSize: 13.5 }} />
              </div>
              {doctorPatients
                .filter((p) => p.name.toLowerCase().includes(patientQ.toLowerCase()))
                .map((p) => (
                  <div key={p.name} className="doc-row">
                    <Avatar src={p.avatar} size={46} radius={14} />
                    <div className="doc-info">
                      <h4>{p.name}</h4>
                      <p>{p.treatment} · {p.clinic}</p>
                      <div className="doc-meta"><span>Next: {p.next}</span><span>{p.visits} visits</span></div>
                    </div>
                  </div>
                ))}
            </div>
          </>
        )}

        {route === 'profile' && (
          <>
            <TopBar
              title="Profile"
              onBack={() => setRoute('home')}
              right={<button className="icon-btn" onClick={() => setDrawerOpen(true)}><Menu size={20} /></button>}
            />
            <div className="screen-body">
              <div className="card" style={{ display: 'flex', gap: 13, alignItems: 'center', marginBottom: 12 }}>
                <Avatar src={me.avatar} size={56} radius={16} />
                <div>
                  <strong style={{ display: 'block', fontSize: 16 }}>{me.short}</strong>
                  <span style={{ fontSize: 12, color: 'var(--muted)' }}>{me.title}</span>
                  <div style={{ fontSize: 11.5, color: 'var(--ink-2)', marginTop: 4 }}>★ {me.rating} · 87 patients · 2467 hrs</div>
                </div>
              </div>

              <div style={{ background: '#e5f2f0', borderRadius: 20, padding: 15, border: '1px solid #cce3e0', marginBottom: 12 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 7, fontSize: 15, fontWeight: 700, color: 'var(--forest)' }}>
                      <CreditCard size={17} /> CAD 124
                    </div>
                    <button style={{ fontSize: 11.5, color: 'var(--ink-2)', marginTop: 6 }} onClick={() => setShowWallet((w) => !w)}>
                      14 Payments · {showWallet ? 'Close' : 'View'} payment history
                    </button>
                  </div>
                  <button className="btn btn-primary btn-sm" style={{ borderRadius: 14 }}>Cash out</button>
                </div>
                {showWallet && (
                  <div style={{ marginTop: 12, paddingTop: 10, borderTop: '1px solid #cce3e0', display: 'grid', gap: 8 }}>
                    <div style={{ background: '#fff', borderRadius: 12, padding: 10, display: 'flex', justifyContent: 'space-between', fontSize: 12.5 }}>
                      <span>Maria Scott · Visit</span><strong style={{ color: 'var(--green)' }}>+ CAD 120</strong>
                    </div>
                    <div style={{ background: '#fff', borderRadius: 12, padding: 10, display: 'flex', justifyContent: 'space-between', fontSize: 12.5 }}>
                      <span>Cash out · by myself</span><strong style={{ color: 'var(--coral)' }}>- CAD 120</strong>
                    </div>
                  </div>
                )}
              </div>

              <button className="menu-row" onClick={() => setRoute('home')}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}><User size={17} color="var(--sage)" /> Personal info</span>
                <ChevronRight size={17} color="var(--muted)" />
              </button>
              <button className="menu-row" onClick={() => setPwdSheet(true)}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}><Settings size={17} color="var(--sage)" /> Settings &amp; Password</span>
                <ChevronRight size={17} color="var(--muted)" />
              </button>
            </div>

            {pwdSheet && (
              <Sheet onClose={() => setPwdSheet(false)}>
                <h3 style={{ margin: '0 0 12px', textAlign: 'center', fontSize: 16 }}>Change password</h3>
                <div style={{ display: 'grid', gap: 10, marginBottom: 14 }}>
                  <input className="input-pill" type="password" defaultValue="my@pass1234" />
                  <input className="input-pill" type="password" placeholder="New Password" />
                  <input className="input-pill" type="password" placeholder="Confirm new Password" />
                </div>
                <button className="btn btn-primary" style={{ marginBottom: 8 }} onClick={() => setPwdSheet(false)}>Confirm</button>
                <button className="btn btn-outline" onClick={() => setPwdSheet(false)}>close</button>
              </Sheet>
            )}
          </>
        )}

        </ScreenStage>

        {drawerOpen && (
          <div className="drawer-wrap">
            <div className="sheet-backdrop" onClick={() => setDrawerOpen(false)} />
            <div className="drawer-panel">
              <div>
                <div style={{ fontSize: 12.5, color: 'var(--muted)', marginBottom: 22 }}>today is Sun, Jun 13</div>
                <button className={'drawer-item' + (route === 'home' ? ' on' : '')} onClick={() => { setDrawerOpen(false); setRoute('home'); }}>Home</button>
                <button className={'drawer-item' + (route === 'profile' ? ' on' : '')} onClick={() => { setDrawerOpen(false); setRoute('profile'); }}>Profile</button>
                <button className={'drawer-item' + (route === 'patients' ? ' on' : '')} onClick={() => { setDrawerOpen(false); setRoute('patients'); }}>Patients &amp; prescriptions</button>
                <button className={'drawer-item' + (route === 'blog' ? ' on' : '')} onClick={() => { setDrawerOpen(false); setRoute('blog'); }}>Blog &amp; articles</button>
                <button className={'drawer-item' + (route === 'timeline' ? ' on' : '')} onClick={() => { setDrawerOpen(false); setRoute('timeline'); }}>Timeline</button>
                <button className={'drawer-item' + (route === 'schedule' ? ' on' : '')} onClick={() => { setDrawerOpen(false); setRoute('schedule'); }}>Schedule (Time Capsules)</button>
                <button className={'drawer-item' + (route === 'login' ? ' on' : '')} onClick={() => { setDrawerOpen(false); setRoute('login'); }}>Log in</button>
                <div style={{ marginTop: 14, paddingTop: 14, borderTop: '1px solid var(--line)' }}>
                  <button
                    className="btn btn-soft btn-sm"
                    style={{ width: '100%' }}
                    onClick={() => { setDrawerOpen(false); onSwitchToPatient(); }}
                  >
                    Switch to Patient App →
                  </button>
                </div>
              </div>
              <button
                onClick={() => setDrawerOpen(false)}
                style={{ width: 36, height: 36, borderRadius: 99, background: '#fff', border: '1px solid var(--line)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}
              >
                <ChevronLeft size={18} />
              </button>
            </div>
          </div>
        )}

        <div className="phone-home-bar" />
      </div>
    </div>
  );
}
