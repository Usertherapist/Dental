import { useState } from 'react';
import { FileText, Mic, PhoneOff, Printer, Send, Video, VideoOff } from 'lucide-react';
import { doctors, prescription } from '../../data';
import { Avatar, TopBar } from '../../components/ui';
import { NavFn } from './types';

export function ConsultScreen({ go, onBack }: { go: NavFn; onBack: () => void }) {
  const doc = doctors[0];
  const [videoMode, setVideoMode] = useState(false);
  const [muted, setMuted] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Array<{ from: 'doc' | 'me'; text: string }>>([
    { from: 'doc', text: 'Hey Maria! I reviewed your 3D scan from Tuesday. Can you tell me more about the sensitivity?' },
    { from: 'me', text: 'Hi Dr. Abolghasemi, it hurts briefly when I drink cold water on the lower right side.' },
    { from: 'doc', text: 'Do not worry — it looks like mild gingival recession. Let us meet in person so I can check the enamel.' },
  ]);

  const sendMsg = () => {
    if (!input.trim()) return;
    setMessages((m) => [...m, { from: 'me', text: input.trim() }]);
    setInput('');
  };

  if (videoMode) {
    return (
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', background: '#0e1726', color: '#fff' }}>
        <div style={{ padding: '10px 18px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: 12.5, opacity: 0.8 }}>● REC 04:18</span>
          <button className="text-btn" style={{ color: '#9ec0ff' }} onClick={() => setVideoMode(false)}>Switch to Chat</button>
        </div>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 12, padding: 20 }}>
          <Avatar src={doc.avatar} size={112} radius={34} />
          <strong style={{ fontSize: 18 }}>{doc.name}</strong>
          <span style={{ fontSize: 13, opacity: 0.72 }}>Encrypted Video Consultation</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 18, padding: '18px 20px 32px' }}>
          <button
            onClick={() => setMuted((m) => !m)}
            style={{ width: 52, height: 52, borderRadius: 99, background: muted ? '#fff' : 'rgba(255,255,255,0.16)', color: muted ? '#111' : '#fff', display: 'grid', placeItems: 'center' }}
          >
            <Mic size={20} />
          </button>
          <button
            onClick={() => setVideoMode(false)}
            style={{ width: 58, height: 58, borderRadius: 99, background: '#e5484d', color: '#fff', display: 'grid', placeItems: 'center' }}
          >
            <PhoneOff size={22} />
          </button>
          <button
            onClick={() => go('prescription')}
            style={{ width: 52, height: 52, borderRadius: 99, background: 'rgba(255,255,255,0.16)', color: '#fff', display: 'grid', placeItems: 'center' }}
            title="View Prescription"
          >
            <FileText size={20} />
          </button>
        </div>
      </div>
    );
  }

  return (
    <>
      <TopBar
        title="Online Visit"
        onBack={onBack}
        right={
          <button className="icon-btn" onClick={() => setVideoMode(true)} aria-label="Start video">
            <Video size={20} color="var(--primary)" />
          </button>
        }
      />
      <div className="chat-head">
        <Avatar src={doc.avatar} size={42} radius={14} />
        <div style={{ flex: 1 }}>
          <strong style={{ display: 'block', fontSize: 14 }}>{doc.name}</strong>
          <span style={{ fontSize: 11.5, color: '#396f6b' }}>Online · Call recording enabled</span>
        </div>
        <button className="btn btn-soft btn-sm" onClick={() => go('prescription')}>Rx</button>
      </div>

      <div className="screen-body" style={{ paddingTop: 10 }}>
        <div><span className="chat-sys">Appointment started at 12:30</span></div>
        <div><span className="chat-sys">You entered the room at 12:31</span></div>

        {messages.map((m, i) => (
          <div key={i} className={'bubble ' + m.from}>{m.text}</div>
        ))}

        <div className="offer-card">
          <strong>{doc.short}</strong> offers you an in-person follow-up appointment. Do you accept it?
          <div className="offer-btns">
            <button className="deny" onClick={() => setMessages((m) => [...m, { from: 'me', text: 'Let us keep it online for now.' }])}>
              Decline
            </button>
            <button className="ok" onClick={() => go('pick-time', { doctorId: doc.id })}>
              Let&apos;s Schedule it
            </button>
          </div>
        </div>
      </div>

      <div className="chat-input">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && sendMsg()}
          placeholder="Write a message..."
        />
        <button onClick={sendMsg} aria-label="Send">
          <Send size={17} />
        </button>
      </div>
    </>
  );
}

export function PrescriptionScreen({ onBack }: { onBack: () => void }) {
  const doc = doctors[0];
  const [printed, setPrinted] = useState(false);

  return (
    <>
      <TopBar title="Digital Rx & X-Ray" onBack={onBack} />
      <div className="screen-body">
        <div className="card" style={{ marginBottom: 14 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
            <span className="tag" style={{ background: '#e7f0ff', color: 'var(--primary)' }}>{prescription.id}</span>
            <span style={{ fontSize: 12, color: 'var(--muted)' }}>{prescription.date}</span>
          </div>
          <strong style={{ display: 'block', fontSize: 15 }}>{doc.name}</strong>
          <span style={{ fontSize: 12, color: 'var(--muted)' }}>{doc.clinic}</span>
          <p style={{ margin: '10px 0 0', fontSize: 12.5, color: 'var(--ink-2)', background: '#f6f9fd', padding: 10, borderRadius: 12 }}>
            <strong>Diagnosis:</strong> {prescription.diagnosis}
          </p>
        </div>

        <div className="card" style={{ marginBottom: 14 }}>
          <h4 style={{ margin: '0 0 10px', fontSize: 14.5 }}>Prescribed Medications (Pharmacy API Ready)</h4>
          {prescription.items.map((it, i) => (
            <div key={i} style={{ padding: '10px 0', borderBottom: i === 0 ? '1px solid var(--line)' : 'none' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <strong style={{ fontSize: 14 }}>{it.drug} {it.strength}</strong>
                <span style={{ fontSize: 12, color: 'var(--primary)', fontWeight: 700 }}>Qty {it.qty}</span>
              </div>
              <div style={{ fontSize: 12, color: 'var(--muted)', marginTop: 3 }}>{it.form} · {it.sig}</div>
            </div>
          ))}
        </div>

        <div className="card" style={{ marginBottom: 14 }}>
          <h4 style={{ margin: '0 0 8px', fontSize: 14.5 }}>Radiography Order (Imaging Center API)</h4>
          <ul style={{ margin: 0, paddingLeft: 18, fontSize: 13, color: 'var(--ink-2)', lineHeight: 1.7 }}>
            {prescription.xrays.map((x) => <li key={x}>{x}</li>)}
          </ul>
        </div>

        <button className="btn btn-primary" onClick={() => setPrinted(true)}>
          <Printer size={17} /> {printed ? 'Sent to Printer / PDF Ready ✓' : 'Print or Send to Pharmacy'}
        </button>
      </div>
    </>
  );
}

export { VideoOff };
