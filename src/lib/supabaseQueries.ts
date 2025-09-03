import { supabase } from '@/integrations/supabase/client';
import { UserRole } from './auth';

export interface Appointment {
  id: string;
  patient_id: string;
  doctor_id: string;
  appointment_date: string;
  appointment_time: string;
  duration: number;
  type: 'consultation' | 'follow-up' | 'checkup' | 'procedure' | 'emergency';
  status: 'scheduled' | 'confirmed' | 'completed' | 'cancelled' | 'no-show';
  reason: string;
  notes?: string;
  created_at: string;
  updated_at: string;
  patient_name?: string;
  doctor_name?: string;
}

export interface MedicalRecord {
  id: string;
  patient_id: string;
  doctor_id: string;
  record_date: string;
  type: 'visit' | 'lab' | 'imaging' | 'procedure' | 'prescription';
  title: string;
  description?: string;
  diagnosis?: string;
  treatment?: string;
  notes?: string;
  attachments?: string[];
  created_at: string;
  updated_at: string;
  doctor_name?: string;
  patient_name?: string;
}

// Simple fetch functions for now
export const fetchAppointments = async (userId: string, userRole: UserRole) => {
  let query = supabase.from('appointments').select('*');
  
  if (userRole === 'patient') {
    query = query.eq('patient_id', userId);
  } else if (userRole === 'doctor') {
    query = query.eq('doctor_id', userId);
  }
  
  const { data, error } = await query.order('appointment_date', { ascending: true });
  if (error) throw error;
  return data || [];
};

export const fetchMedicalRecords = async (userId: string, userRole: UserRole) => {
  let query = supabase.from('medical_records').select('*');
  
  if (userRole === 'patient') {
    query = query.eq('patient_id', userId);
  } else if (userRole === 'doctor') {
    query = query.eq('doctor_id', userId);
  }
  
  const { data, error } = await query.order('record_date', { ascending: false });
  if (error) throw error;
  return data || [];
};

export const fetchWellnessPlans = async (userId: string, userRole: UserRole) => {
  let query = supabase.from('wellness_plans').select('*');
  
  if (userRole === 'patient') {
    query = query.eq('patient_id', userId);
  }
  
  const { data, error } = await query.order('created_at', { ascending: false });
  if (error) throw error;
  return data || [];
};