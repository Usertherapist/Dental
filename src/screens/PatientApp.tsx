import { useState } from 'react';
import { doctors } from '../data';
import { StatusBar } from '../components/ui';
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
}: {
  route: PatientRoute;
  setRoute: (r: PatientRoute) => void;
}) {
  const [, setHistory] = useState<PatientRoute[]>(['home']);
  const [doctorId, setDoctorId] = useState<string>('abolghasemi');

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

  return (
    <div className="phone-frame">
      <div className="phone-notch" />
      <div className="phone-screen">
        <StatusBar />
        {route === 'home' && <HomeScreen go={go} />}
        {route === 'book' && <AppointmentSetup go={go} onBack={back} />}
        {route === 'doctors' && <DoctorsList go={go} onBack={back} />}
        {route === 'doctor' && <DoctorProfile doctor={doctor} go={go} onBack={back} />}
        {route === 'pick-time' && <PickTime doctor={doctor} go={go} onBack={back} />}
        {route === 'records' && <RecordsArchive go={go} onBack={back} />}
        {route === 'record-detail' && <RecordDetail onBack={back} />}
        {route === 'timeline' && <TimelineScreen go={go} onBack={back} />}
        {route === 'add-reminder' && <AddReminder onBack={back} />}
        {route === 'consult' && <ConsultScreen go={go} onBack={back} />}
        {route === 'prescription' && <PrescriptionScreen onBack={back} />}
        {route === 'profile' && <ProfileScreen go={go} onBack={back} />}
        {route === 'blog' && <BlogScreen onBack={back} />}
        <div className="phone-home-bar" />
      </div>
    </div>
  );
}
