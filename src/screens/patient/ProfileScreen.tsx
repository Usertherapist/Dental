import { useState } from 'react';
import {
  ChevronDown,
  ChevronRight,
  ChevronUp,
  CreditCard,
  HeartPulse,
  Menu,
  Minus,
  Plus,
  Settings,
  Sparkles,
  User,
} from 'lucide-react';
import { healthForm, patient, YN } from '../../data';
import { Avatar, Sheet, TopBar } from '../../components/ui';
import { NavFn } from './types';

type ProfileView = 'hub' | 'personal' | 'medical' | 'lifestyle' | 'settings';
type PickerKind = null | 'weight' | 'height' | 'blood' | 'marital' | 'password';

const payments = [
  { kind: 'Appointment', title: 'Dr. Jim Robb', date: 'MAY 22, 10:30-12:00', amount: '- CAD 120', neg: true },
  { kind: 'Add Credit', title: 'by myself', date: 'MAY 9, 10:37', amount: '+ CAD 120', neg: false },
  { kind: 'Appointment', title: 'Dr. Jim Robb', date: 'MAY 2, 10:30-12:00', amount: '- CAD 120', neg: true },
  { kind: 'Add Credit', title: 'by myself', date: 'APR 28, 09:15', amount: '+ CAD 120', neg: false },
];

export function ProfileScreen({
  onBack,
  onOpenMenu,
}: {
  go: NavFn;
  onBack: () => void;
  onOpenMenu: () => void;
}) {
  const [view, setView] = useState<ProfileView>('hub');
  const [showPayments, setShowPayments] = useState(false);
  const [credit, setCredit] = useState(124);
  const [picker, setPicker] = useState<PickerKind>(null);

  const [weight, setWeight] = useState(58);
  const [height, setHeight] = useState(178);
  const [blood, setBlood] = useState('A+');
  const [marital, setMarital] = useState('Single');
  const [pct, setPct] = useState(45);

  const [answers, setAnswers] = useState<Record<string, YN>>(() => {
    const map: Record<string, YN> = {};
    healthForm[0].items.slice(0, 6).forEach((it, idx) => {
      map[it.q] = idx === 1 ? 'no' : idx === 2 ? 'yes' : idx === 3 ? 'dk' : undefined;
    });
    return map;
  });
  const [activeQ, setActiveQ] = useState<string | null>(null);
  const [pwdSaved, setPwdSaved] = useState(false);

  const handleBack = () => {
    if (view !== 'hub') setView('hub');
    else onBack();
  };

  const questions = healthForm[0].items.slice(0, 6);

  return (
    <>
      <TopBar
        title={
          view === 'hub'
            ? 'Profile'
            : view === 'personal'
              ? 'Personal info'
              : view === 'medical'
                ? 'Medical info'
                : view === 'lifestyle'
                  ? 'Life style'
                  : 'Settings'
        }
        onBack={handleBack}
        right={
          <button className="icon-btn" onClick={onOpenMenu} aria-label="Menu">
            <Menu size={20} />
          </button>
        }
      />

      <div className="screen-body">
        {view === 'hub' && (
          <>
            <div className="card" style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 12 }}>
              <Avatar src={patient.avatar} size={56} radius={16} />
              <div style={{ flex: 1 }}>
                <strong style={{ display: 'block', fontSize: 17 }}>{patient.first}</strong>
                <span style={{ fontSize: 13, color: 'var(--ink-2)' }}>{patient.last}</span>
              </div>
              <button className="text-btn" onClick={() => setView('personal')}>Edit</button>
            </div>

            <div
              style={{
                background: '#e5f2f0',
                borderRadius: 20,
                padding: 15,
                border: '1px solid #cce3e0',
                marginBottom: 14,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 7, fontSize: 15, fontWeight: 700, color: 'var(--forest)' }}>
                    <CreditCard size={17} /> CAD {credit}
                  </div>
                  <button
                    onClick={() => setShowPayments((s) => !s)}
                    style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: 11.5, color: 'var(--ink-2)', marginTop: 8 }}
                  >
                    14 Payments · {showPayments ? 'Close payment history' : 'View payment history'}
                    {showPayments ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
                  </button>
                </div>
                <button
                  className="btn btn-primary btn-sm"
                  style={{ borderRadius: 14, padding: '10px 14px', flexDirection: 'column', gap: 2, lineHeight: 1.15 }}
                  onClick={() => setCredit((c) => c + 50)}
                >
                  <span>Add</span>
                  <span>Credit +</span>
                </button>
              </div>

              {showPayments && (
                <div style={{ marginTop: 14, paddingTop: 12, borderTop: '1px solid #cce3e0', display: 'grid', gap: 8 }}>
                  {payments.map((p, i) => (
                    <div
                      key={i}
                      style={{
                        background: '#fff',
                        borderRadius: 14,
                        padding: '10px 12px',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                      }}
                    >
                      <div>
                        <span style={{ display: 'block', fontSize: 10.5, color: 'var(--muted)' }}>{p.kind}</span>
                        <strong style={{ display: 'block', fontSize: 13 }}>{p.title}</strong>
                        <span style={{ fontSize: 10.5, color: 'var(--muted)' }}>{p.date}</span>
                      </div>
                      <span
                        style={{
                          padding: '6px 10px',
                          borderRadius: 10,
                          fontSize: 12,
                          fontWeight: 700,
                          background: p.neg ? '#f9d7dc' : '#cef2cb',
                          color: p.neg ? '#a12d3c' : '#1b662a',
                        }}
                      >
                        {p.amount}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <button className="menu-row" onClick={() => setView('personal')}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}><User size={18} color="var(--sage)" /> Personal info</span>
              <ChevronRight size={17} color="var(--muted)" />
            </button>
            <button className="menu-row" onClick={() => setView('medical')}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}><HeartPulse size={18} color="var(--sage)" /> Medical info (ADA S500)</span>
              <ChevronRight size={17} color="var(--muted)" />
            </button>
            <button className="menu-row" onClick={() => setView('lifestyle')}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}><Sparkles size={18} color="var(--sage)" /> Life style</span>
              <ChevronRight size={17} color="var(--muted)" />
            </button>
            <button className="menu-row" onClick={() => setView('settings')}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}><Settings size={18} color="var(--sage)" /> Settings</span>
              <ChevronRight size={17} color="var(--muted)" />
            </button>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 6px', fontSize: 12.5, color: 'var(--muted)' }}>
              <span>Version (6.3.4)</span>
              <strong style={{ color: 'var(--primary)' }}>Upgrade</strong>
            </div>
          </>
        )}

        {view === 'personal' && (
          <>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
              <Avatar src={patient.avatar} size={52} radius={16} />
              <span className="text-btn">Change Profile Picture</span>
            </div>

            <div style={{ display: 'grid', gap: 9 }}>
              <input className="input-pill" defaultValue={`${patient.first} ${patient.last}`} placeholder="Name" />
              <input className="input-pill" defaultValue={patient.email} placeholder="email" />
              <input className="input-pill" defaultValue={patient.phone} placeholder="Business/Cell Phone" />
              <input className="input-pill" defaultValue={patient.occupation} placeholder="Occupation" />
              <button className="select-box" onClick={() => setPicker('weight')}>
                <span>Weight</span><strong>{weight} kg</strong>
              </button>
              <button className="select-box" onClick={() => setPicker('height')}>
                <span>Height</span><strong>{height} cm</strong>
              </button>
              <button className="select-box" onClick={() => setPicker('blood')}>
                <span>Blood Group</span><strong>{blood}</strong>
              </button>
              <button className="select-box" onClick={() => setPicker('marital')}>
                <span>Marital status</span><strong>{marital}</strong>
              </button>
            </div>

            <button
              className="btn btn-primary"
              style={{ marginTop: 16 }}
              onClick={() => { setPct((p) => Math.min(100, p + 15)); setView('medical'); }}
            >
              Complete Profile ({pct}%)
            </button>
          </>
        )}

        {(view === 'medical' || view === 'lifestyle') && (
          <>
            {view === 'medical' && (
              <input className="input-pill" defaultValue="Date of last dental x-rays: May 2026" style={{ marginBottom: 14 }} />
            )}
            <div style={{ textAlign: 'center', fontSize: 12.5, color: 'var(--muted)', marginBottom: 12 }}>
              Answer following Questions (tap any row)
            </div>
            <div className="card" style={{ padding: '6px 14px' }}>
              {questions.map((it) => {
                const a = answers[it.q];
                return (
                  <button
                    key={it.q}
                    onClick={() => setActiveQ(it.q)}
                    style={{
                      width: '100%',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: 10,
                      padding: '13px 0',
                      borderBottom: '1px solid var(--line)',
                      textAlign: 'left',
                      fontSize: 13,
                    }}
                  >
                    <span style={{ color: 'var(--ink)' }}>{it.q}</span>
                    <strong
                      style={{
                        flexShrink: 0,
                        fontSize: 12,
                        color: a === 'yes' ? 'var(--green)' : a === 'no' ? 'var(--coral)' : a === 'dk' ? 'var(--ink-2)' : 'var(--muted)',
                      }}
                    >
                      {a === 'yes' ? 'YES' : a === 'no' ? 'NO' : a === 'dk' ? "Don't know" : 'not answered'}
                    </strong>
                  </button>
                );
              })}
            </div>
            <button className="btn btn-primary" style={{ marginTop: 16 }} onClick={() => setView('hub')}>
              Complete Profile ({pct}%)
            </button>
          </>
        )}

        {view === 'settings' && (
          <>
            {pwdSaved && (
              <div style={{ background: 'var(--mint)', color: 'var(--mint-ink)', padding: 11, borderRadius: 14, fontSize: 13, fontWeight: 700, marginBottom: 12 }}>
                Password was changed ✓
              </div>
            )}
            <button className="menu-row" onClick={() => setPicker('password')}>
              <span>Change password</span>
              <ChevronRight size={17} color="var(--muted)" />
            </button>
            <button className="menu-row"><span>Help &amp; Support</span><ChevronRight size={17} color="var(--muted)" /></button>
            <button className="menu-row"><span>Privacy &amp; Policy (PIPEDA Canada)</span><ChevronRight size={17} color="var(--muted)" /></button>
            <button className="menu-row" style={{ color: 'var(--coral)' }} onClick={onBack}><span>Log out</span></button>
          </>
        )}
      </div>

      {/* Interactive Bottom Sheets matching pat #10-#20 & doc #45 */}
      {picker === 'weight' && (
        <Sheet onClose={() => setPicker(null)}>
          <h3 style={{ margin: '0 0 14px', textAlign: 'center', fontSize: 16 }}>Weight</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 6, marginBottom: 14 }}>
            {[['<50', 46], ['50-70', 58], ['70-90', 78], ['90<', 94]].map(([lbl, v]) => (
              <button
                key={String(lbl)}
                onClick={() => setWeight(Number(v))}
                style={{
                  padding: '8px 4px',
                  borderRadius: 10,
                  background: '#edf5f5',
                  fontSize: 12,
                  fontWeight: 700,
                  color: 'var(--primary)',
                }}
              >
                {lbl}
              </button>
            ))}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
            <button className="btn btn-primary btn-sm" onClick={() => setWeight((w) => Math.max(30, w - 1))}><Minus size={16} /></button>
            <strong style={{ fontSize: 20 }}>{weight} kg</strong>
            <button className="btn btn-primary btn-sm" onClick={() => setWeight((w) => w + 1)}><Plus size={16} /></button>
          </div>
          <button className="btn btn-primary" style={{ marginBottom: 8 }} onClick={() => { setPct((p) => Math.min(100, p + 5)); setPicker(null); }}>Confirm</button>
          <button className="btn btn-outline" onClick={() => setPicker(null)}>close</button>
          <div style={{ marginTop: 12, height: 14, borderRadius: 99, background: '#edf5f5', overflow: 'hidden', position: 'relative' }}>
            <div style={{ width: `${pct}%`, height: '100%', background: 'var(--mint)' }} />
            <span style={{ position: 'absolute', inset: 0, textAlign: 'center', fontSize: 10, fontWeight: 700, lineHeight: '14px' }}>%{pct} completed</span>
          </div>
        </Sheet>
      )}

      {picker === 'height' && (
        <Sheet onClose={() => setPicker(null)}>
          <h3 style={{ margin: '0 0 14px', textAlign: 'center', fontSize: 16 }}>Height</h3>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
            <button className="btn btn-primary btn-sm" onClick={() => setHeight((h) => Math.max(120, h - 1))}><Minus size={16} /></button>
            <strong style={{ fontSize: 20 }}>{height} cm</strong>
            <button className="btn btn-primary btn-sm" onClick={() => setHeight((h) => h + 1)}><Plus size={16} /></button>
          </div>
          <button className="btn btn-primary" style={{ marginBottom: 8 }} onClick={() => setPicker(null)}>Confirm</button>
          <button className="btn btn-outline" onClick={() => setPicker(null)}>close</button>
        </Sheet>
      )}

      {picker === 'blood' && (
        <Sheet onClose={() => setPicker(null)}>
          <h3 style={{ margin: '0 0 14px', textAlign: 'center', fontSize: 16 }}>Blood Group</h3>
          <div className="problem-grid">
            {['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-'].map((g) => (
              <button key={g} className={'prob-chip' + (blood === g ? ' on' : '')} onClick={() => { setBlood(g); setPicker(null); }}>
                {g}
              </button>
            ))}
          </div>
          <button className="btn btn-outline" onClick={() => setPicker(null)}>close</button>
        </Sheet>
      )}

      {picker === 'marital' && (
        <Sheet onClose={() => setPicker(null)}>
          <h3 style={{ margin: '0 0 14px', textAlign: 'center', fontSize: 16 }}>Marital status</h3>
          <div className="problem-grid">
            {['Single', 'Married'].map((m) => (
              <button key={m} className={'prob-chip' + (marital === m ? ' on' : '')} onClick={() => { setMarital(m); setPicker(null); }}>
                {m}
              </button>
            ))}
          </div>
          <button className="btn btn-outline" onClick={() => setPicker(null)}>close</button>
        </Sheet>
      )}

      {picker === 'password' && (
        <Sheet onClose={() => setPicker(null)}>
          <h3 style={{ margin: '0 0 14px', textAlign: 'center', fontSize: 16 }}>Change password</h3>
          <div style={{ display: 'grid', gap: 10, marginBottom: 14 }}>
            <input className="input-pill" type="password" defaultValue="my@pass1234" placeholder="Current Password" />
            <input className="input-pill" type="password" placeholder="New Password" />
            <input className="input-pill" type="password" placeholder="Confirm new Password" />
          </div>
          <button className="btn btn-primary" style={{ marginBottom: 8 }} onClick={() => { setPwdSaved(true); setPicker(null); }}>Confirm</button>
          <button className="btn btn-outline" onClick={() => setPicker(null)}>close</button>
        </Sheet>
      )}

      {activeQ && (
        <Sheet onClose={() => setActiveQ(null)}>
          <h3 style={{ margin: '0 0 12px', textAlign: 'center', fontSize: 16 }}>Medical Questions</h3>
          <div style={{ background: '#f2f8f8', borderRadius: 16, padding: 14, fontSize: 14, color: 'var(--ink)', marginBottom: 14 }}>
            {activeQ}
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8, marginBottom: 12 }}>
            <button
              style={{ padding: 13, borderRadius: 14, border: '1.5px solid var(--green)', color: 'var(--green)', fontWeight: 700 }}
              onClick={() => { setAnswers((a) => ({ ...a, [activeQ]: 'yes' })); setPct((p) => Math.min(100, p + 5)); setActiveQ(null); }}
            >
              Yes
            </button>
            <button
              style={{ padding: 13, borderRadius: 14, border: '1.5px solid var(--coral)', color: 'var(--coral)', fontWeight: 700 }}
              onClick={() => { setAnswers((a) => ({ ...a, [activeQ]: 'no' })); setPct((p) => Math.min(100, p + 5)); setActiveQ(null); }}
            >
              NO
            </button>
            <button
              style={{ padding: 13, borderRadius: 14, border: '1.5px solid #cbd9db', color: 'var(--ink-2)', fontWeight: 700 }}
              onClick={() => { setAnswers((a) => ({ ...a, [activeQ]: 'dk' })); setPct((p) => Math.min(100, p + 5)); setActiveQ(null); }}
            >
              Don&apos;t know
            </button>
          </div>
          <div style={{ height: 14, borderRadius: 99, background: '#edf5f5', overflow: 'hidden', position: 'relative' }}>
            <div style={{ width: `${pct}%`, height: '100%', background: 'var(--mint)' }} />
            <span style={{ position: 'absolute', inset: 0, textAlign: 'center', fontSize: 10, fontWeight: 700, lineHeight: '14px' }}>%{pct} completed</span>
          </div>
        </Sheet>
      )}
    </>
  );
}
