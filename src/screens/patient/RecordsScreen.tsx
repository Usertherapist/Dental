import { useState } from 'react';
import { Camera, Check, FileImage, Menu, Plus, RotateCw, ScanSearch, Send, Sparkles, Trash2 } from 'lucide-react';
import { doctorComments, records as initialRecords } from '../../data';
import { Intraoral, Sheet, TopBar, XrayArt } from '../../components/ui';
import { NavFn } from './types';

export function RecordsArchive({
  go,
  onBack,
  onOpenMenu,
}: {
  go: NavFn;
  onBack: () => void;
  onOpenMenu: () => void;
}) {
  const [list, setList] = useState(initialRecords);
  const [removed, setRemoved] = useState<(typeof initialRecords)[number] | null>(null);
  const [uploadOpen, setUploadOpen] = useState(false);
  const [uploaded, setUploaded] = useState(false);

  const removeItem = (id: string) => {
    const item = list.find((x) => x.id === id) ?? null;
    setRemoved(item);
    setList((prev) => prev.filter((x) => x.id !== id));
  };

  const undoRemove = () => {
    if (!removed) return;
    setList((prev) => [...prev, removed]);
    setRemoved(null);
  };

  return (
    <>
      <TopBar
        title="Records"
        onBack={onBack}
        right={
          <button className="icon-btn" onClick={onOpenMenu} aria-label="Menu">
            <Menu size={20} />
          </button>
        }
      />
      <div className="screen-body" style={{ display: 'flex', flexDirection: 'column' }}>
        <p style={{ margin: '0 0 12px', textAlign: 'center', fontSize: 12, color: 'var(--muted)' }}>
          Scan a new, View history and remove any outdated scan
        </p>

        <div style={{ flex: 1 }}>
          {list.map((r) => (
            <div
              key={r.id}
              style={{
                background: '#fff',
                borderRadius: 20,
                border: '1px solid var(--line)',
                padding: '12px 13px',
                display: 'flex',
                alignItems: 'center',
                gap: 11,
                marginBottom: 10,
              }}
            >
              <span
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: 13,
                  background: 'var(--slate)',
                  color: '#fff',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <ScanSearch size={19} />
              </span>
              <div style={{ flex: 1, minWidth: 0 }}>
                <strong style={{ display: 'block', fontSize: 13.5 }}>{r.date}</strong>
                <span className="tag" style={{ padding: '2px 8px', fontSize: 10.5, marginTop: 3, display: 'inline-block' }}>
                  {r.assigned}
                </span>
              </div>
              <button
                className="btn btn-outline btn-sm"
                style={{ padding: '6px 11px', fontSize: 12 }}
                onClick={() => go('record-detail')}
              >
                View Scan
              </button>
              <button className="icon-btn" onClick={() => removeItem(r.id)} aria-label="Delete scan">
                <Trash2 size={15} color="var(--coral)" />
              </button>
            </div>
          ))}
        </div>

        {removed && (
          <div
            style={{
              background: '#fff',
              border: '1px solid var(--line)',
              borderRadius: 14,
              padding: '10px 14px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: 10,
              fontSize: 12.5,
            }}
          >
            <span>Scan was removed</span>
            <button style={{ color: 'var(--coral)', fontWeight: 700 }} onClick={undoRemove}>Undo</button>
          </div>
        )}

        <div
          style={{
            background: '#edf6f5',
            borderRadius: 20,
            padding: 12,
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            border: '1px solid var(--line)',
          }}
        >
          <div style={{ flex: 1, fontSize: 11.5, color: 'var(--ink-2)', lineHeight: 1.4 }}>
            Scan a new record in scan app and upload image to your record history
          </div>
          <button
            className="btn btn-outline btn-sm"
            style={{ borderColor: 'var(--primary)', color: 'var(--primary)', borderRadius: 14, padding: '9px 12px' }}
            onClick={() => { setUploaded(false); setUploadOpen(true); }}
          >
            new Record <Plus size={14} />
          </button>
        </div>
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
  const rec = initialRecords[0];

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
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12.5, color: 'var(--sage)', marginBottom: 8 }}>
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

        <div style={{ fontSize: 13.5, fontWeight: 700, color: 'var(--sage)' }}>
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

        <div style={{ fontSize: 13.5, fontWeight: 700, color: 'var(--sage)', marginBottom: 8 }}>
          Attached Panoramic X-Ray
        </div>
        <div style={{ borderRadius: 16, overflow: 'hidden', height: 112, marginBottom: 16 }}>
          <XrayArt />
        </div>

        <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--sage)', marginBottom: 8, display: 'flex', alignItems: 'center', gap: 6 }}>
          <Sparkles size={15} /> Doctors Comments &amp; Reviews
        </div>
        {doctorComments.map((c, i) => (
          <div key={i} className="card" style={{ marginBottom: 10, padding: 14 }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--sage)' }}>
              {c.by} <span style={{ fontWeight: 400, color: 'var(--muted)' }}>· {c.when}</span>
            </div>
            <p style={{ margin: '6px 0 0', fontSize: 12.5, lineHeight: 1.48, color: 'var(--ink-2)' }}>{c.text}</p>
          </div>
        ))}
      </div>
    </>
  );
}
