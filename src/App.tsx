import { useState } from 'react';
import {
  BookOpen,
  Calendar,
  Clock,
  FileHeart,
  Home,
  MessageSquare,
  Monitor,
  ScanSearch,
  Smartphone,
  Stethoscope,
} from 'lucide-react';
import { PatientApp } from './screens/PatientApp';
import { DoctorPortal } from './screens/DoctorPortal';
import { PatientRoute } from './screens/patient/types';

const flows: { route: PatientRoute; title: string; sub: string; icon: JSX.Element }[] = [
  { route: 'home', title: 'Patient Home', sub: 'Welcome Maria · Following up tiles', icon: <Home size={16} /> },
  { route: 'book', title: 'Book Appointment', sub: 'Problem sheet → Doctors → 30m slots', icon: <Calendar size={16} /> },
  { route: 'record-detail', title: '3D Scan & Records', sub: '2D intraoral → 3D mesh & X-rays', icon: <ScanSearch size={16} /> },
  { route: 'timeline', title: 'Following Up Timeline', sub: 'Appointments, actions & reminders', icon: <Clock size={16} /> },
  { route: 'consult', title: 'Online Visit & Rx', sub: 'Encrypted chat, video & digital Rx', icon: <MessageSquare size={16} /> },
  { route: 'profile', title: 'ADA Health History', sub: 'Interactive Form S500 & medications', icon: <FileHeart size={16} /> },
  { route: 'blog', title: 'Dental Blog', sub: 'Articles, bookmarks & reading view', icon: <BookOpen size={16} /> },
];

export default function App() {
  const [surface, setSurface] = useState<'patient' | 'doctor'>('patient');
  const [route, setRoute] = useState<PatientRoute>('home');

  return (
    <div className="showcase">
      <header className="sc-header">
        <div className="sc-brand">
          <div className="sc-logo">
            <Stethoscope size={20} />
          </div>
          <div>
            <h1>724 Dental Monitoring</h1>
            <p>Interactive UI Showcase · Patient &amp; Dentist Experience</p>
          </div>
        </div>

        <div className="sc-mode" role="tablist" aria-label="App view">
          <button className={surface === 'patient' ? 'on' : ''} onClick={() => setSurface('patient')}>
            <Smartphone size={15} /> Patient App
          </button>
          <button className={surface === 'doctor' ? 'on' : ''} onClick={() => setSurface('doctor')}>
            <Monitor size={15} /> Doctor Portal
          </button>
        </div>

        <div className="sc-badge">
          <span className="sc-dot" /> Product Sans · Interactive Prototype
        </div>
      </header>

      {surface === 'patient' ? (
        <main className="sc-stage">
          <aside className="sc-rail">
            <div className="sc-card">
              <h2>Core User Flows</h2>
              <p>
                Click inside the phone naturally, or jump directly to any primary screen from the case study below.
              </p>
              <div className="flow-list">
                {flows.map((f) => {
                  const active =
                    route === f.route ||
                    (f.route === 'book' && ['doctors', 'doctor', 'pick-time'].includes(route)) ||
                    (f.route === 'record-detail' && route === 'records') ||
                    (f.route === 'timeline' && route === 'add-reminder') ||
                    (f.route === 'consult' && route === 'prescription');
                  return (
                    <button key={f.route} className={'flow-btn' + (active ? ' on' : '')} onClick={() => setRoute(f.route)}>
                      <span className="flow-ic">{f.icon}</span>
                      <div>
                        <strong>{f.title}</strong>
                        <span>{f.sub}</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="sc-card">
              <h2>Design Notes</h2>
              <p>
                Reconstructed from the original wireframes, visual explorations, and ADA Form S500 specifications with Product Sans typography.
              </p>
              <div className="sc-meta">
                <span className="sc-chip">Product Sans</span>
                <span className="sc-chip">3D Home Scan</span>
                <span className="sc-chip">ADA Form S500</span>
                <span className="sc-chip">Tele-Dentistry</span>
              </div>
            </div>
          </aside>

          <section className="phone-area">
            <PatientApp route={route} setRoute={setRoute} />
          </section>
        </main>
      ) : (
        <main className="sc-stage wide">
          <DoctorPortal />
        </main>
      )}
    </div>
  );
}
