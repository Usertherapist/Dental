import { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { NavFn } from './types';

export function RegisterScreen({
  go,
  onSwitchToDoctor,
}: {
  go: NavFn;
  onSwitchToDoctor: () => void;
}) {
  const [usePhone, setUsePhone] = useState(true);
  const [step, setStep] = useState<'input' | 'otp' | 'complete'>('input');
  const [phone, setPhone] = useState('+1 604 555 5555');
  const [email, setEmail] = useState('maria.scott@gmail.com');
  const [code, setCode] = useState('A76-HO9-989');

  return (
    <div className="dental-pattern" style={{ flex: 1, display: 'flex', flexDirection: 'column', position: 'relative' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 20px' }}>
        <strong style={{ fontSize: 22, color: 'var(--ink)' }}>Register</strong>
        <button
          onClick={onSwitchToDoctor}
          style={{ fontSize: 13.5, fontWeight: 700, color: 'var(--sage)', padding: '6px 10px', borderRadius: 10 }}
        >
          I&apos;m Doctor
        </button>
      </div>

      <div className="auth-hero-wrap">
        <div className="auth-visual">
          <div className="auth-visual-media">
            <img src="/img/scan3d.jpg" alt="3D Dental Monitoring" />
            <span className="auth-pill-float">3D Home Scan</span>
            <div className="auth-visual-cap">
              <strong>724 Dental Monitoring</strong>
              <span>Remote 3D scans, instant tele-dentistry &amp; care timeline</span>
            </div>
          </div>
        </div>
      </div>

      <div
        style={{
          background: '#fff',
          borderTopLeftRadius: 30,
          borderTopRightRadius: 30,
          padding: '22px 20px 28px',
          boxShadow: '0 -12px 34px rgba(36, 55, 70, 0.08)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
          <strong style={{ fontSize: 15 }}>
            {step === 'otp' ? 'Verify phone' : usePhone ? 'Enter phone number' : 'Enter email'}
          </strong>
          <button
            onClick={() => { setUsePhone((v) => !v); setStep('input'); }}
            style={{
              fontSize: 11.5,
              fontWeight: 700,
              color: 'var(--primary)',
              border: '1px solid #cbd9db',
              padding: '5px 11px',
              borderRadius: 999,
            }}
          >
            {usePhone ? 'Use email instead' : 'Use phone instead'}
          </button>
        </div>

        {step === 'input' && (
          <>
            <input
              className="input-pill"
              value={usePhone ? phone : email}
              onChange={(e) => (usePhone ? setPhone(e.target.value) : setEmail(e.target.value))}
              placeholder={usePhone ? 'Phone number' : 'email address'}
            />
            <button
              className="btn btn-primary"
              style={{ marginTop: 14 }}
              onClick={() => setStep(usePhone ? 'otp' : 'complete')}
            >
              continue
            </button>
          </>
        )}

        {step === 'otp' && (
          <>
            <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 6 }}>
              <input className="input-pill" value={phone} readOnly style={{ flex: 1 }} />
              <button className="btn btn-primary btn-sm" onClick={() => setStep('input')}>Edit</button>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 11.5, color: 'var(--green)', marginBottom: 12 }}>
              <CheckCircle2 size={13} /> verification code sent
            </div>
            <label style={{ display: 'block', fontSize: 11.5, color: 'var(--muted)', marginBottom: 5 }}>verification code</label>
            <input className="input-pill" value={code} onChange={(e) => setCode(e.target.value)} />
            <button className="btn btn-primary" style={{ marginTop: 14 }} onClick={() => setStep('complete')}>
              Enter
            </button>
          </>
        )}
      </div>

      {step === 'complete' && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'rgba(20, 38, 46, 0.34)',
            backdropFilter: 'blur(4px)',
            display: 'grid',
            placeItems: 'center',
            padding: 24,
            zIndex: 50,
          }}
        >
          <div style={{ background: '#fff', borderRadius: 24, width: '100%', overflow: 'hidden', textAlign: 'center', boxShadow: '0 20px 50px rgba(0,0,0,0.18)' }}>
            <div style={{ padding: '22px 20px 18px' }}>
              <strong style={{ display: 'block', fontSize: 17, marginBottom: 6 }}>Complete profile</strong>
              <p style={{ margin: 0, fontSize: 13, color: 'var(--ink-2)', lineHeight: 1.5 }}>
                You didn&apos;t complete your profile. For better services and appointment let&apos;s do it now.
              </p>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', borderTop: '1px solid var(--line)' }}>
              <button
                style={{ padding: 14, fontWeight: 700, fontSize: 14, color: 'var(--coral)', borderRight: '1px solid var(--line)' }}
                onClick={() => go('home')}
              >
                Later
              </button>
              <button
                style={{ padding: 14, fontWeight: 700, fontSize: 14, color: 'var(--primary)' }}
                onClick={() => go('profile')}
              >
                OK
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
