import { useState } from 'react';
import { ChevronLeft } from 'lucide-react';
import { doctors } from '../data';
import { StatusBar } from '../components/ui';
import { ScreenStage } from '../components/Motion';
import { RegisterScreen } from './patient/RegisterScreen';
import { HomeScreen } from './patient/HomeScreen';
import { AppointmentSetup, DoctorProfile, DoctorsList, PickTime } from './patient/BookingFlow';
import { RecordDetail, RecordsArchive } from './patient/RecordsScreen';
import { AddReminder, TimelineScreen } from './patient/TimelineScreen';
import { ConsultScreen, PrescriptionScreen } from './patient/ConsultScreen';
import { ProfileScreen } from './patient/ProfileScreen';
import { BlogScreen } from './patient/BlogScreen';
import { NavFn, PatientRoute } from './patient/types';

export function PatientApp({
  route,
  setRoute,
  onSwitchToDoctor,
}: {
  route: PatientRoute;
  setRoute: (r: PatientRoute) => void;
  onSwitchToDoctor: () => void;
}) {
  const [, setHistory] = useState<PatientRoute[]>(['home']);
  const [doctorId, setDoctorId] = useState<string>('abolghasemi');
  const [drawerOpen, setDrawerOpen] = useState(false);

  const go: NavFn = (next, params) => {
    if (params?.doctorId) setDoctorId(params.doctorId);
    setHistory((h) => [...h, next]);
    setRoute(next);
  };

  const back = () => {
    setHistory((h) => {
      if (h.length <= 1) {
        setRoute('home');
        return ['home'];
      }
      const nextHist = h.slice(0, -1);
      setRoute(nextHist[nextHist.length - 1]);
      return nextHist;
    });
  };

  const doctor = doctors.find((d) => d.id === doctorId) ?? doctors[0];

  const jumpDrawer = (r: PatientRoute) => {
    setDrawerOpen(false);
    go(r);
  };

  return (
    <div className="phone-frame">
      <div className="phone-notch" />
      <div className="phone-screen">
        <StatusBar />
        <ScreenStage animKey={route}>
          {route === 'register' && <RegisterScreen go={go} onSwitchToDoctor={onSwitchToDoctor} />}
          {route === 'home' && <HomeScreen go={go} onOpenMenu={() => setDrawerOpen(true)} />}
          {route === 'book' && <AppointmentSetup go={go} onBack={back} />}
          {route === 'doctors' && <DoctorsList go={go} onBack={back} />}
          {route === 'doctor' && <DoctorProfile doctor={doctor} go={go} onBack={back} />}
          {route === 'pick-time' && <PickTime doctor={doctor} go={go} onBack={back} />}
          {route === 'records' && <RecordsArchive go={go} onBack={back} onOpenMenu={() => setDrawerOpen(true)} />}
          {route === 'record-detail' && <RecordDetail onBack={back} />}
          {route === 'timeline' && <TimelineScreen go={go} onBack={back} onOpenMenu={() => setDrawerOpen(true)} />}
          {route === 'add-reminder' && <AddReminder onBack={back} />}
          {route === 'consult' && <ConsultScreen go={go} onBack={back} />}
          {route === 'prescription' && <PrescriptionScreen onBack={back} />}
          {route === 'profile' && <ProfileScreen go={go} onBack={back} onOpenMenu={() => setDrawerOpen(true)} />}
          {route === 'blog' && <BlogScreen onBack={back} />}
        </ScreenStage>

        {drawerOpen && (
          <div className="drawer-wrap">
            <div className="sheet-backdrop" onClick={() => setDrawerOpen(false)} />
            <div className="drawer-panel">
              <div>
                <div style={{ fontSize: 12.5, color: 'var(--muted)', marginBottom: 22 }}>today is Sun, Jun 13</div>
                <button className={'drawer-item' + (route === 'home' ? ' on' : '')} onClick={() => jumpDrawer('home')}>Home</button>
                <button className={'drawer-item' + (route === 'profile' ? ' on' : '')} onClick={() => jumpDrawer('profile')}>Profile</button>
                <button className={'drawer-item' + (route === 'book' ? ' on' : '')} onClick={() => jumpDrawer('book')}>Set an Appointment</button>
                <button className={'drawer-item' + (route === 'records' ? ' on' : '')} onClick={() => jumpDrawer('records')}>Submit a Record</button>
                <button className={'drawer-item' + (route === 'timeline' ? ' on' : '')} onClick={() => jumpDrawer('timeline')}>Timeline</button>
                <button className={'drawer-item' + (route === 'blog' ? ' on' : '')} onClick={() => jumpDrawer('blog')}>Blog</button>
                <button className={'drawer-item' + (route === 'register' ? ' on' : '')} onClick={() => jumpDrawer('register')}>Register / Login</button>
                <div style={{ marginTop: 14, paddingTop: 14, borderTop: '1px solid var(--line)' }}>
                  <button
                    className="btn btn-soft btn-sm"
                    style={{ width: '100%' }}
                    onClick={() => { setDrawerOpen(false); onSwitchToDoctor(); }}
                  >
                    Switch to Doctor App →
                  </button>
                </div>
              </div>
              <button
                onClick={() => setDrawerOpen(false)}
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: 99,
                  background: '#fff',
                  border: '1px solid var(--line)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--ink-2)',
                }}
                aria-label="Close drawer"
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
