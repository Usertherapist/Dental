export type PatientRoute =
  | 'register'
  | 'home'
  | 'book'
  | 'doctors'
  | 'doctor'
  | 'pick-time'
  | 'records'
  | 'record-detail'
  | 'timeline'
  | 'add-reminder'
  | 'consult'
  | 'prescription'
  | 'profile'
  | 'blog';

export type NavFn = (route: PatientRoute, params?: { doctorId?: string; recordId?: string }) => void;
