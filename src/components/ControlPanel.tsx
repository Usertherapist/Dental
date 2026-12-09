import { useLayoutEffect, useRef } from 'react';
import { RotateCcw, SlidersHorizontal, Smartphone, Stethoscope, X } from 'lucide-react';
import gsap from 'gsap';
import { getDur, MotionSpeed } from './Motion';

export type FlowEntry = {
  key: string;
  title: string;
  sub: string;
  icon: JSX.Element;
  active: boolean;
  onSelect: () => void;
};

export function ControlPanel({
  open,
  onOpen,
  onClose,
  surface,
  onSurface,
  flows,
  speed,
  onSpeed,
  onReset,
}: {
  open: boolean;
  onOpen: () => void;
  onClose: () => void;
  surface: 'patient' | 'doctor-mob';
  onSurface: (s: 'patient' | 'doctor-mob') => void;
  flows: FlowEntry[];
  speed: MotionSpeed;
  onSpeed: (s: MotionSpeed) => void;
  onReset: () => void;
}) {
  const panelRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (!open || !panelRef.current || !bgRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(bgRef.current, { opacity: 0 }, { opacity: 1, duration: getDur(0.24), ease: 'power2.out' });
      gsap.fromTo(
        panelRef.current,
        { xPercent: -100 },
        { xPercent: 0, duration: getDur(0.38), ease: 'power4.out' },
      );
      const items = panelRef.current?.querySelectorAll('.flow-btn');
      if (items?.length) {
        gsap.fromTo(
          items,
          { opacity: 0, x: -14 },
          { opacity: 1, x: 0, duration: getDur(0.34), stagger: 0.03, ease: 'power3.out', delay: 0.06 },
        );
      }
    });
    return () => ctx.revert();
  }, [open, surface]);

  return (
    <>
      {!open && (
        <button className="cp-tab" onClick={onOpen} aria-label="Open Control Panel">
          <SlidersHorizontal size={13} />
          <span>Control Panel</span>
        </button>
      )}

      {open && (
        <div className="cp-overlay">
          <div ref={bgRef} className="cp-backdrop" onClick={onClose} />
          <aside ref={panelRef} className="cp-drawer" aria-label="Control Panel">
            <div className="cp-head">
              <div>
                <strong>Control Panel</strong>
                <span>724 Dental Prototype</span>
              </div>
              <button className="cp-close" onClick={onClose} aria-label="Close">
                <X size={18} />
              </button>
            </div>

            <div className="cp-sec">
              <label>App Experience</label>
              <div className="cp-seg">
                <button className={surface === 'patient' ? 'on' : ''} onClick={() => onSurface('patient')}>
                  <Smartphone size={14} /> Patient
                </button>
                <button className={surface === 'doctor-mob' ? 'on' : ''} onClick={() => onSurface('doctor-mob')}>
                  <Stethoscope size={14} /> Doctor
                </button>
              </div>
            </div>

            <div className="cp-sec">
              <label>Animation Feel (GSAP)</label>
              <div className="cp-seg three">
                {(['smooth', 'snappy', 'slow'] as const).map((sp) => (
                  <button key={sp} className={speed === sp ? 'on' : ''} onClick={() => onSpeed(sp)}>
                    {sp === 'smooth' ? 'Smooth' : sp === 'snappy' ? 'Snappy' : 'Slow-Mo'}
                  </button>
                ))}
              </div>
            </div>

            <div className="cp-sec" style={{ flex: 1, overflowY: 'auto', minHeight: 0 }}>
              <label>Quick Navigate</label>
              <div className="flow-list" style={{ marginTop: 6 }}>
                {flows.map((f) => (
                  <button
                    key={f.key}
                    className={'flow-btn' + (f.active ? ' on' : '')}
                    onClick={() => {
                      f.onSelect();
                      onClose();
                    }}
                  >
                    <span className="flow-ic">{f.icon}</span>
                    <div className="flow-text">
                      <strong>{f.title}</strong>
                      <span>{f.sub}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <div className="cp-foot">
              <button
                className="btn btn-soft btn-sm"
                style={{ width: '100%' }}
                onClick={() => {
                  onReset();
                  onClose();
                }}
              >
                <RotateCcw size={14} /> Reset to Home
              </button>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
