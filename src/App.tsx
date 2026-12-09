import { useState } from 'react';
import {
  BookOpen,
  Calendar,
  CalendarRange,
  Clock,
  FileEdit,
  FileHeart,
  Home,
  LogIn,
  MessageSquare,
  Monitor,
  ScanSearch,
  Smartphone,
  Stethoscope,
  Users,
} from 'lucide-react';
import { PatientApp } from './screens/PatientApp';
import { DoctorMobileApp, DoctorMobRoute } from './screens/DoctorMobileApp';
import { DoctorPortal } from './screens/DoctorPortal';
import { PatientRoute } from './screens/patient/types';
import { ControlPanel, FlowEntry } from './components/ControlPanel';
import { MotionSpeed, setMotionSpeed } from './components/Motion';

const patientFlows: { route: PatientRoute; title: string; sub: string; icon: JSX.Element }[] = [
  { route: 'home', title: 'Dental Care Home', sub: 'Maria Scott · Timeline & quick tiles', icon: <Home size={16} /> },
  { route: 'register', title: 'Register & OTP', sub: 'Phone/Email verify & Doctor toggle', icon: <LogIn size={16} /> },
  { route: 'book', title: 'Book Appointment', sub: 'Problem sheet → Doctors → Slots', icon: <Calendar size={16} /> },
  { route: 'records', title: 'Records & 3D Scan', sub: 'Scan list, Undo delete & 3D mesh', icon: <ScanSearch size={16} /> },
  { route: 'timeline', title: 'Timeline & Reminders', sub: 'Teal/Slate cards & Reminder sheet', icon: <Clock size={16} /> },
  { route: 'consult', title: 'Online Visit & Rx', sub: 'Chat offer card, Video & Digital Rx', icon: <MessageSquare size={16} /> },
  { route: 'profile', title: 'Profile, Wallet & ADA', sub: 'Credit history, pickers & S500 Q&A', icon: <FileHeart size={16} /> },
  { route: 'blog', title: 'Dental Blog', sub: 'Articles, bookmarks & reading view', icon: <BookOpen size={16} /> },
];

const doctorMobFlows: { route: DoctorMobRoute; title: string; sub: string; icon: JSX.Element }[] = [
  { route: 'home', title: 'Doctor Home', sub: 'Stats, Timeline & quick actions', icon: <Home size={16} /> },
  { route: 'timeline', title: 'Doctor Timeline', sub: 'Monthly online & in-person visits', icon: <Clock size={16} /> },
  { route: 'schedule', title: 'Time Capsules', sub: 'Weekly/Monthly mint schedule bars', icon: <CalendarRange size={16} /> },
  { route: 'add-capsule', title: 'New Time Capsule', sub: 'Interactive day, hours & duration', icon: <Calendar size={16} /> },
  { route: 'blog', title: 'Blog Manager', sub: 'Review queue, Published & Deported', icon: <BookOpen size={16} /> },
  { route: 'blog-editor', title: 'Article Block Editor', sub: 'Add & reorder title, text & X-ray', icon: <FileEdit size={16} /> },
  { route: 'patients', title: 'Patients & Rx', sub: 'Searchable patient directory', icon: <Users size={16} /> },
  { route: 'login', title: 'Doctor Login', sub: 'Auth screen & Patient switch', icon: <LogIn size={16} /> },
];

export default function App() {
  const [surface, setSurface] = useState<'patient' | 'doctor-mob' | 'doctor-tab'>('patient');
  const [patRoute, setPatRoute] = useState<PatientRoute>('home');
  const [docRoute, setDocRoute] = useState<DoctorMobRoute>('home');
  const [cpOpen, setCpOpen] = useState(false);
  const [speed, setSpeed] = useState<MotionSpeed>('smooth');

  const changeSpeed = (s: MotionSpeed) => {
    setSpeed(s);
    setMotionSpeed(s);
  };

  const isMobileSurface = surface === 'patient' || surface === 'doctor-mob';

  const cpFlows: FlowEntry[] =
    surface === 'doctor-mob'
      ? doctorMobFlows.map((f) => ({
          key: f.route,
          title: f.title,
          sub: f.sub,
          icon: f.icon,
          active: docRoute === f.route,
          onSelect: () => setDocRoute(f.route),
        }))
      : patientFlows.map((f) => ({
          key: f.route,
          title: f.title,
          sub: f.sub,
          icon: f.icon,
          active:
            patRoute === f.route ||
            (f.route === 'book' && ['doctors', 'doctor', 'pick-time'].includes(patRoute)) ||
            (f.route === 'records' && patRoute === 'record-detail') ||
            (f.route === 'timeline' && patRoute === 'add-reminder') ||
            (f.route === 'consult' && patRoute === 'prescription'),
          onSelect: () => setPatRoute(f.route),
        }));

  return (
    <div className={'showcase' + (isMobileSurface ? ' mobile-full' : '')}>
      <header className="sc-header">
        <div className="sc-brand">
          <div className="sc-logo">
            <Stethoscope size={20} />
          </div>
          <div>
            <h1>724 Dental Monitoring</h1>
            <p>Interactive UI Showcase · Patient &amp; Dentist Apps</p>
          </div>
        </div>

        <div className="sc-mode" role="tablist" aria-label="App view">
          <button className={surface === 'patient' ? 'on' : ''} onClick={() => setSurface('patient')}>
            <Smartphone size={15} /> Patient App
          </button>
          <button className={surface === 'doctor-mob' ? 'on' : ''} onClick={() => setSurface('doctor-mob')}>
            <Stethoscope size={15} /> Doctor App
          </button>
          <button className={surface === 'doctor-tab' ? 'on' : ''} onClick={() => setSurface('doctor-tab')}>
            <Monitor size={15} /> Doctor Tablet
          </button>
        </div>

        <div className="sc-badge">
          <span className="sc-dot" /> GSAP Motion · Product Sans
        </div>
      </header>

      {surface === 'patient' && (
        <main className="sc-stage">
          <aside className="sc-rail">
            <div className="sc-card">
              <h2>Patient Flows</h2>
              <p>Click inside the phone naturally, or jump directly to any primary screen below.</p>
              <div className="flow-list">
                {cpFlows.map((f) => (
                  <button key={f.key} className={'flow-btn' + (f.active ? ' on' : '')} onClick={f.onSelect}>
                    <span className="flow-ic">{f.icon}</span>
                    <div className="flow-text">
                      <strong>{f.title}</strong>
                      <span>{f.sub}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </aside>

          <section className="phone-area">
            <PatientApp
              route={patRoute}
              setRoute={setPatRoute}
              onSwitchToDoctor={() => { setSurface('doctor-mob'); setDocRoute('home'); }}
            />
          </section>
        </main>
      )}

      {surface === 'doctor-mob' && (
        <main className="sc-stage">
          <aside className="sc-rail">
            <div className="sc-card">
              <h2>Doctor Mobile Flows</h2>
              <p>Complete dentist companion app: Time Capsule scheduling, block blog editor, and patient timeline.</p>
              <div className="flow-list">
                {cpFlows.map((f) => (
                  <button key={f.key} className={'flow-btn' + (f.active ? ' on' : '')} onClick={f.onSelect}>
                    <span className="flow-ic">{f.icon}</span>
                    <div className="flow-text">
                      <strong>{f.title}</strong>
                      <span>{f.sub}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </aside>

          <section className="phone-area">
            <DoctorMobileApp
              route={docRoute}
              setRoute={setDocRoute}
              onSwitchToPatient={() => { setSurface('patient'); setPatRoute('home'); }}
            />
          </section>
        </main>
      )}

      {surface === 'doctor-tab' && (
        <main className="sc-stage wide">
          <DoctorPortal />
        </main>
      )}

      {isMobileSurface && (
        <ControlPanel
          open={cpOpen}
          onOpen={() => setCpOpen(true)}
          onClose={() => setCpOpen(false)}
          surface={surface}
          onSurface={(s) => setSurface(s)}
          flows={cpFlows}
          speed={speed}
          onSpeed={changeSpeed}
          onReset={() => (surface === 'patient' ? setPatRoute('home') : setDocRoute('home'))}
        />
      )}
    </div>
  );
}
