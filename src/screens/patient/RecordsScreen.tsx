import { useState } from 'react';
import { Camera, Check, FileImage, Plus, RotateCw, Search, Send, Sparkles } from 'lucide-react';
import { doctorComments, records } from '../../data';
import { Intraoral, Sheet, TopBar, XrayArt } from '../../components/ui';
import { NavFn } from './types';

export function RecordsArchive({ go, onBack }: { go: NavFn; onBack: () => void }) {
  const [query, setQuery] = useState('');
  const [uploadOpen, setUploadOpen] = useState(false);
  const [uploaded, setUploaded] = useState(false);

  const filtered = records.filter(
    (r) => r.title.toLowerCase().includes(query.toLowerCase()) || r.tag.toLowerCase().includes(query.toLowerCase()),
  );

  return (
    <>
      <TopBar
        title="Dental Records"
        onBack={onBack}
        right={
          <button className="icon-btn" onClick={() => { setUploaded(false); setUploadOpen(true); }} aria-label="New record">
            <Plus size={22} />
          </button>
        }
      />
      <div className="screen-body">
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, background: '#fff', borderRadius: 14, padding: '10px 13px', border: '1px solid var(--line)', marginBottom: 14 }}>
          <Search size={16} color="var(--muted)" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search cases, scans, X-rays..."
            style={{ border: 0, outline: 0, width: '100%', fontSize: 13.5 }}
          />
        </div>

        <button
          className="card"
          style={{ width: '100%', textAlign: 'left', marginBottom: 14, padding: 0, overflow: 'hidden', border: '1.5px solid #d5e4ff' }}
          onClick={() => go('record-detail')}
        >
          <div style={{ position: 'relative', height: 148, background: '#08123b' }}>
            <img src="/img/scan3d.jpg" alt="3D Dental Scan" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            <span style={{ position: 'absolute', top: 10, left: 12, background: 'rgba(8,18,59,0.65)', color: '#fff', padding: '4px 10px', borderRadius: 999, fontSize: 11, fontWeight: 700 }}>
              Latest 3D Scan
            </span>
          </div>
          <div style={{ padding: 14 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11.5, color: 'var(--muted)' }}>
              <span>{records[0].date}</span>
              <span>{records[0].assigned}</span>
            </div>
            <strong style={{ display: 'block', marginTop: 4, fontSize: 15 }}>{records[0].title}</strong>
            <span style={{ fontSize: 12, color: 'var(--primary)', fontWeight: 700 }}>Tap to inspect 3D mesh & doctor notes →</span>
          </div>
        </button>

        {filtered.slice(1).map((r) => (
          <button
            key={r.id}
            className="card"
            style={{ width: '100%', textAlign: 'left', marginBottom: 10, display: 'flex', gap: 12, alignItems: 'center' }}
            onClick={() => go('record-detail')}
          >
            <div style={{ width: 64, height: 64, borderRadius: 14, overflow: 'hidden', flexShrink: 0 }}>
              {r.tag === 'Radiography' ? <XrayArt /> : <Intraoral n={1} />}
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <span className="tag" style={{ padding: '2px 8px', fontSize: 10.5 }}>{r.tag}</span>
              <strong style={{ display: 'block', fontSize: 14, marginTop: 4 }}>{r.title}</strong>
              <span style={{ fontSize: 11.5, color: 'var(--muted)' }}>{r.date} · {r.assigned}</span>
            </div>
          </button>
        ))}

        <button className="btn btn-primary" style={{ marginTop: 8 }} onClick={() => { setUploaded(false); setUploadOpen(true); }}>
          <Camera size={18} /> Submit a new 3D / X-ray record
        </button>
      </div>

      {uploadOpen && (
        <Sheet onClose={() => setUploadOpen(false)}>
          <h3 style={{ margin: '0 0 6px', textAlign: 'center', fontSize: 17 }}>Submit a Record</h3>
          <p style={{ margin: '0 0 14px', textAlign: 'center', fontSize: 12.5, color: 'var(--muted)' }}>
            Import radiography from email / messaging apps or capture with home dental camera.
          </p>
          {uploaded ? (
            <div style={{ textAlign: 'center', padding: '16px 0' }}>
              <Check size={40} color="var(--green)" style={{ margin: '0 auto 8px' }} />
              <strong>Record sent to Dr. Abolghasemi</strong>
              <p style={{ fontSize: 12.5, color: 'var(--muted)', margin: '6px 0 16px' }}>3D reconstruction is queued and linked to your timeline.</p>
              <button className="btn btn-primary" onClick={() => { setUploadOpen(false); go('record-detail'); }}>
                Open 3D Record
              </button>
            </div>
          ) : (
            <div style={{ display: 'grid', gap: 10 }}>
              <button className="btn btn-soft" onClick={() => setUploaded(true)}>
                <Camera size={18} /> Capture with Home Intraoral Camera
              </button>
              <button className="btn btn-outline" onClick={() => setUploaded(true)}>
                <FileImage size={18} /> Import X-Ray from Gallery / Email
              </button>
            </div>
          )}
        </Sheet>
      )}
    </>
  );
}

export function RecordDetail({ onBack }: { onBack: () => void }) {
  const [angle, setAngle] = useState(0);
  const [viewer3d, setViewer3d] = useState(false);
  const [sent, setSent] = useState(false);
  const rec = records[0];

  return (
    <>
      <TopBar
        title="Record"
        onBack={onBack}
        right={
          <button className="text-btn" onClick={() => setSent(true)}>
            {sent ? 'Sent ✓' : <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>Send <Send size={13} /></span>}
          </button>
        }
      />
      <div className="screen-body">
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12.5, color: '#64878f', marginBottom: 8 }}>
          <span>{rec.date}</span>
          <span>Assigned by {rec.assigned}</span>
        </div>

        <p style={{ margin: '0 0 12px', fontSize: 13.5, lineHeight: 1.5, color: 'var(--ink-2)' }}>{rec.note}</p>

        <div className="scan-box" onClick={() => setAngle((a) => (a + 1) % 3)}>
          <img
            src="/img/scan3d.jpg"
            alt="Generated 3D dental arch"
            style={{
              transform: viewer3d
                ? `scale(1.16) perspective(600px) rotateY(${angle === 0 ? -12 : angle === 1 ? 14 : 0}deg)`
                : 'scale(1)',
            }}
          />
          <div className="scan-overlay-top">Generated 3D</div>
          <button
            className="scan-btn"
            onClick={(e) => {
              e.stopPropagation();
              setViewer3d((v) => !v);
              setAngle((a) => (a + 1) % 3);
            }}
          >
            {viewer3d ? (
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}><RotateCw size={13} /> Rotate 3D</span>
            ) : (
              'View 3D'
            )}
          </button>
        </div>

        <div style={{ fontSize: 13.5, fontWeight: 700, color: '#58828a' }}>
          3D result rendered from below 2D images
        </div>
        <div className="intra-row">
          {[0, 1, 2].map((n) => (
            <div key={n} className="intra-card">
              <Intraoral n={n} />
              <div className="intra-label">View<br />image No.{n + 1}</div>
            </div>
          ))}
        </div>

        <div style={{ fontSize: 13.5, fontWeight: 700, color: '#58828a', marginBottom: 8 }}>
          Attached Panoramic X-Ray
        </div>
        <div style={{ borderRadius: 16, overflow: 'hidden', height: 112, marginBottom: 16 }}>
          <XrayArt />
        </div>

        <div style={{ fontSize: 14, fontWeight: 700, color: '#58828a', marginBottom: 8, display: 'flex', alignItems: 'center', gap: 6 }}>
          <Sparkles size={15} /> Doctors Comments & Reviews
        </div>
        {doctorComments.map((c, i) => (
          <div key={i} className="card" style={{ marginBottom: 10, padding: 14 }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: '#58828a' }}>
              {c.by} <span style={{ fontWeight: 400, color: 'var(--muted)' }}>· {c.when}</span>
            </div>
            <p style={{ margin: '6px 0 0', fontSize: 12.5, lineHeight: 1.48, color: 'var(--ink-2)' }}>{c.text}</p>
          </div>
        ))}
      </div>
    </>
  );
}
