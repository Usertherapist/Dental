import { useState } from 'react';
import { ChevronDown, ChevronUp, ShieldCheck } from 'lucide-react';
import { healthForm, medications, patient, YN } from '../../data';
import { Avatar, TopBar } from '../../components/ui';
import { NavFn } from './types';

export function ProfileScreen({ go, onBack }: { go: NavFn; onBack: () => void }) {
  const [openSec, setOpenSec] = useState<string>('Dental information');
  const [answers, setAnswers] = useState<Record<string, YN>>(() => {
    const map: Record<string, YN> = {};
    healthForm.forEach((sec) => sec.items.forEach((it) => { map[it.q] = it.a; }));
    return map;
  });

  const setAns = (q: string, v: YN) => setAnswers((prev) => ({ ...prev, [q]: v }));

  return (
    <>
      <TopBar title="Dental Profile" onBack={onBack} />
      <div className="screen-body">
        <div className="card" style={{ display: 'flex', gap: 14, alignItems: 'center', marginBottom: 14 }}>
          <Avatar src={patient.avatar} size={62} radius={20} ring />
          <div>
            <h3 style={{ margin: 0, fontSize: 17 }}>{patient.first} {patient.last}</h3>
            <div style={{ fontSize: 12, color: 'var(--muted)', marginTop: 2 }}>{patient.patientId} · {patient.city}</div>
            <div style={{ display: 'flex', gap: 8, marginTop: 6, fontSize: 11.5, color: 'var(--ink-2)' }}>
              <span>{patient.sex}</span>
              <span>· {patient.height}</span>
              <span>· {patient.weight}</span>
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 7, fontSize: 12, color: '#2b6cb0', background: '#ebf4ff', padding: '9px 12px', borderRadius: 13, marginBottom: 14 }}>
          <ShieldCheck size={16} />
          <span>ADA Form S500 Health History · Encrypted & PIPEDA compliant</span>
        </div>

        {healthForm.map((sec) => {
          const isOpen = openSec === sec.section;
          return (
            <div key={sec.section} className="acc">
              <button className="acc-head" onClick={() => setOpenSec(isOpen ? '' : sec.section)}>
                <div>
                  <strong>{sec.section}</strong>
                  <span>{sec.caption}</span>
                </div>
                {isOpen ? <ChevronUp size={18} color="var(--muted)" /> : <ChevronDown size={18} color="var(--muted)" />}
              </button>
              {isOpen && (
                <div className="acc-body">
                  {sec.items.map((it) => {
                    const val = answers[it.q];
                    return (
                      <div key={it.q} className="yn-row">
                        <span>{it.q}</span>
                        <div className="yn-group">
                          {(['yes', 'no', 'dk'] as const).map((opt) => (
                            <button
                              key={opt}
                              className={val === opt ? opt : ''}
                              onClick={() => setAns(it.q, opt)}
                            >
                              {opt === 'dk' ? 'DK' : opt === 'yes' ? 'Yes' : 'No'}
                            </button>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}

        <div className="acc">
          <button className="acc-head" onClick={() => setOpenSec(openSec === 'meds' ? '' : 'meds')}>
            <div>
              <strong>Using Medications</strong>
              <span>{medications.length} recorded prescriptions</span>
            </div>
            {openSec === 'meds' ? <ChevronUp size={18} color="var(--muted)" /> : <ChevronDown size={18} color="var(--muted)" />}
          </button>
          {openSec === 'meds' && (
            <div className="acc-body">
              {medications.map((m) => (
                <div key={m.name} style={{ padding: '10px 0', borderBottom: '1px solid #f1f5fa', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <strong style={{ display: 'block', fontSize: 13.5 }}>{m.name}</strong>
                    <span style={{ fontSize: 11.5, color: 'var(--muted)' }}>{m.dose} · {m.period}</span>
                  </div>
                  <span className="tag" style={{ fontSize: 11 }}>{m.left}</span>
                </div>
              ))}
              <button className="btn btn-soft btn-sm" style={{ marginTop: 10 }} onClick={() => go('prescription')}>
                View digital Rx
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
