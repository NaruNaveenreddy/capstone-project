// In-memory data store for the healthcare application
import { create } from 'zustand';

// Types
export interface Patient {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  gender: 'male' | 'female' | 'other';
  address: string;
  emergencyContact: {
    name: string;
    phone: string;
    relationship: string;
  };
  medicalHistory: MedicalRecord[];
  allergies: string[];
  medications: string[];
  bloodType: string;
  insuranceInfo: {
    provider: string;
    policyNumber: string;
  };
}

export interface MedicalRecord {
  id: string;
  patientId: string;
  date: string;
  type: 'visit' | 'lab' | 'imaging' | 'procedure' | 'prescription';
  title: string;
  description: string;
  doctorId: string;
  doctorName: string;
  diagnosis?: string;
  treatment?: string;
  notes?: string;
  attachments?: string[];
}

export interface Doctor {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  specialization: string;
  licenseNumber: string;
  department: string;
  availableHours: {
    [key: string]: { start: string; end: string; };
  };
}

export interface Appointment {
  id: string;
  patientId: string;
  doctorId: string;
  date: string;
  time: string;
  duration: number; // minutes
  type: 'consultation' | 'follow-up' | 'checkup' | 'procedure' | 'emergency';
  status: 'scheduled' | 'confirmed' | 'completed' | 'cancelled' | 'no-show';
  reason: string;
  notes?: string;
  patientName?: string;
  doctorName?: string;
}

export interface WellnessPlan {
  id: string;
  patientId: string;
  type: 'diet' | 'exercise' | 'combined';
  title: string;
  description: string;
  goals: string[];
  recommendations: string[];
  createdDate: string;
  duration: string; // e.g., "4 weeks"
}

export interface User {
  id: string;
  email: string;
  role: 'admin' | 'doctor' | 'patient';
  firstName: string;
  lastName: string;
  profileData?: Patient | Doctor;
}

// Store interface
interface HealthcareStore {
  // Auth
  currentUser: User | null;
  isAuthenticated: boolean;
  
  // Data
  patients: Patient[];
  doctors: Doctor[];
  appointments: Appointment[];
  medicalRecords: MedicalRecord[];
  wellnessPlans: WellnessPlan[];
  
  // Auth actions
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  register: (userData: Partial<User>, profileData?: any) => Promise<boolean>;
  
  // Patient actions
  addPatient: (patient: Omit<Patient, 'id'>) => void;
  updatePatient: (id: string, updates: Partial<Patient>) => void;
  deletePatient: (id: string) => void;
  getPatientById: (id: string) => Patient | undefined;
  
  // Medical records actions
  addMedicalRecord: (record: Omit<MedicalRecord, 'id'>) => void;
  getPatientRecords: (patientId: string) => MedicalRecord[];
  
  // Doctor actions
  addDoctor: (doctor: Omit<Doctor, 'id'>) => void;
  getDoctorById: (id: string) => Doctor | undefined;
  
  // Appointment actions
  addAppointment: (appointment: Omit<Appointment, 'id'>) => void;
  updateAppointment: (id: string, updates: Partial<Appointment>) => void;
  getAppointmentsByPatient: (patientId: string) => Appointment[];
  getAppointmentsByDoctor: (doctorId: string) => Appointment[];
  
  // Wellness plan actions
  addWellnessPlan: (plan: Omit<WellnessPlan, 'id'>) => void;
  getPatientWellnessPlans: (patientId: string) => WellnessPlan[];
}

// Mock data
const mockDoctors: Doctor[] = [
  {
    id: 'doc-1',
    firstName: 'Sarah',
    lastName: 'Johnson',
    email: 'sarah.johnson@healthcenter.com',
    phone: '+1-555-0101',
    specialization: 'Cardiology',
    licenseNumber: 'MD12345',
    department: 'Cardiology',
    availableHours: {
      monday: { start: '09:00', end: '17:00' },
      tuesday: { start: '09:00', end: '17:00' },
      wednesday: { start: '09:00', end: '17:00' },
      thursday: { start: '09:00', end: '17:00' },
      friday: { start: '09:00', end: '15:00' },
    }
  },
  {
    id: 'doc-2',
    firstName: 'Michael',
    lastName: 'Chen',
    email: 'michael.chen@healthcenter.com',
    phone: '+1-555-0102',
    specialization: 'Internal Medicine',
    licenseNumber: 'MD12346',
    department: 'General Medicine',
    availableHours: {
      monday: { start: '08:00', end: '16:00' },
      tuesday: { start: '08:00', end: '16:00' },
      wednesday: { start: '08:00', end: '16:00' },
      thursday: { start: '08:00', end: '16:00' },
      friday: { start: '08:00', end: '14:00' },
    }
  }
];

const mockPatients: Patient[] = [
  {
    id: 'patient-1',
    firstName: 'Emma',
    lastName: 'Wilson',
    email: 'emma.wilson@email.com',
    phone: '+1-555-0201',
    dateOfBirth: '1990-05-15',
    gender: 'female',
    address: '123 Maple Street, Springfield, IL 62701',
    emergencyContact: {
      name: 'John Wilson',
      phone: '+1-555-0202',
      relationship: 'Spouse'
    },
    medicalHistory: [],
    allergies: ['Penicillin'],
    medications: ['Lisinopril 10mg'],
    bloodType: 'A+',
    insuranceInfo: {
      provider: 'Blue Cross Blue Shield',
      policyNumber: 'BCBS123456789'
    }
  }
];

// Zustand store
export const useHealthcareStore = create<HealthcareStore>((set, get) => ({
  // Initial state
  currentUser: null,
  isAuthenticated: false,
  patients: mockPatients,
  doctors: mockDoctors,
  appointments: [],
  medicalRecords: [],
  wellnessPlans: [],
  
  // Auth actions
  login: async (email: string, password: string) => {
    // Mock authentication
    const users = [
      { id: 'admin-1', email: 'admin@healthcenter.com', password: 'admin123', role: 'admin' as const, firstName: 'Admin', lastName: 'User' },
      { id: 'doc-1', email: 'sarah.johnson@healthcenter.com', password: 'doctor123', role: 'doctor' as const, firstName: 'Sarah', lastName: 'Johnson' },
      { id: 'patient-1', email: 'emma.wilson@email.com', password: 'patient123', role: 'patient' as const, firstName: 'Emma', lastName: 'Wilson' }
    ];
    
    const user = users.find(u => u.email === email && u.password === password);
    if (user) {
      set({ 
        currentUser: { ...user },
        isAuthenticated: true 
      });
      return true;
    }
    return false;
  },
  
  logout: () => {
    set({ currentUser: null, isAuthenticated: false });
  },
  
  register: async (userData, profileData) => {
    const id = `${userData.role}-${Date.now()}`;
    const newUser: User = {
      id,
      email: userData.email!,
      role: userData.role!,
      firstName: userData.firstName!,
      lastName: userData.lastName!,
      profileData
    };
    
    if (userData.role === 'patient' && profileData) {
      get().addPatient({ ...profileData, id });
    } else if (userData.role === 'doctor' && profileData) {
      get().addDoctor({ ...profileData, id });
    }
    
    set({ currentUser: newUser, isAuthenticated: true });
    return true;
  },
  
  // Patient actions
  addPatient: (patient) => {
    const id = `patient-${Date.now()}`;
    set(state => ({
      patients: [...state.patients, { ...patient, id }]
    }));
  },
  
  updatePatient: (id, updates) => {
    set(state => ({
      patients: state.patients.map(p => p.id === id ? { ...p, ...updates } : p)
    }));
  },

  deletePatient: (id) => {
    set(state => ({
      patients: state.patients.filter(p => p.id !== id)
    }));
  },
  
  getPatientById: (id) => {
    return get().patients.find(p => p.id === id);
  },
  
  // Medical records
  addMedicalRecord: (record) => {
    const id = `record-${Date.now()}`;
    set(state => ({
      medicalRecords: [...state.medicalRecords, { ...record, id }]
    }));
  },
  
  getPatientRecords: (patientId) => {
    return get().medicalRecords.filter(r => r.patientId === patientId);
  },
  
  // Doctor actions
  addDoctor: (doctor) => {
    const id = `doc-${Date.now()}`;
    set(state => ({
      doctors: [...state.doctors, { ...doctor, id }]
    }));
  },
  
  getDoctorById: (id) => {
    return get().doctors.find(d => d.id === id);
  },
  
  // Appointment actions
  addAppointment: (appointment) => {
    const id = `apt-${Date.now()}`;
    const patient = get().getPatientById(appointment.patientId);
    const doctor = get().getDoctorById(appointment.doctorId);
    
    set(state => ({
      appointments: [...state.appointments, {
        ...appointment,
        id,
        patientName: patient ? `${patient.firstName} ${patient.lastName}` : 'Unknown',
        doctorName: doctor ? `Dr. ${doctor.firstName} ${doctor.lastName}` : 'Unknown'
      }]
    }));
  },
  
  updateAppointment: (id, updates) => {
    set(state => ({
      appointments: state.appointments.map(a => a.id === id ? { ...a, ...updates } : a)
    }));
  },
  
  getAppointmentsByPatient: (patientId) => {
    return get().appointments.filter(a => a.patientId === patientId);
  },
  
  getAppointmentsByDoctor: (doctorId) => {
    return get().appointments.filter(a => a.doctorId === doctorId);
  },
  
  // Wellness plans
  addWellnessPlan: (plan) => {
    const id = `plan-${Date.now()}`;
    set(state => ({
      wellnessPlans: [...state.wellnessPlans, { ...plan, id }]
    }));
  },
  
  getPatientWellnessPlans: (patientId) => {
    return get().wellnessPlans.filter(p => p.patientId === patientId);
  }
}));