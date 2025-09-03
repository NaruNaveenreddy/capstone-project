import { create } from 'zustand';
import { supabase } from '@/integrations/supabase/client';
import { User, Session } from '@supabase/supabase-js';

export type UserRole = 'admin' | 'doctor' | 'patient';

export interface Profile {
  id: string;
  email: string;
  role: UserRole;
  first_name: string;
  last_name: string;
  created_at: string;
  updated_at: string;
}

export interface PatientData {
  id: string;
  phone?: string;
  date_of_birth?: string;
  gender?: 'male' | 'female' | 'other';
  address?: string;
  emergency_contact?: {
    name: string;
    phone: string;
    relationship: string;
  };
  allergies?: string[];
  medications?: string[];
  blood_type?: string;
  insurance_info?: {
    provider: string;
    policyNumber: string;
  };
}

export interface DoctorData {
  id: string;
  phone?: string;
  specialization: string;
  license_number: string;
  department: string;
  available_hours?: Record<string, { start: string; end: string }>;
}

interface AuthStore {
  user: User | null;
  session: Session | null;
  profile: Profile | null;
  isLoading: boolean;
  isAuthenticated: boolean;

  // Auth actions
  signIn: (email: string, password: string) => Promise<{ error?: string }>;
  signUp: (email: string, password: string, userData: {
    role: UserRole;
    firstName: string;
    lastName: string;
    additionalData?: Partial<PatientData | DoctorData>;
  }) => Promise<{ error?: string }>;
  signOut: () => Promise<void>;
  initialize: () => Promise<void>;
  
  // Profile actions
  fetchProfile: () => Promise<void>;
}

export const useAuthStore = create<AuthStore>((set, get) => ({
  user: null,
  session: null,
  profile: null,
  isLoading: false,
  isAuthenticated: false,

  signIn: async (email: string, password: string) => {
    set({ isLoading: true });
    
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      set({ isLoading: false });
      return { error: error.message };
    }

    set({ 
      user: data.user,
      session: data.session,
      isAuthenticated: true,
      isLoading: false 
    });

    await get().fetchProfile();
    return {};
  },

  signUp: async (email: string, password: string, userData) => {
    set({ isLoading: true });

    const redirectUrl = `${window.location.origin}/`;
    
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        emailRedirectTo: redirectUrl,
        data: {
          role: userData.role,
          first_name: userData.firstName,
          last_name: userData.lastName,
        }
      }
    });

    if (error) {
      set({ isLoading: false });
      return { error: error.message };
    }

    if (data.user && userData.additionalData) {
      // Insert additional role-specific data
      if (userData.role === 'patient') {
        const patientData = userData.additionalData as Partial<PatientData>;
        await supabase
          .from('patients')
          .insert({
            id: data.user.id,
            ...patientData
          });
      } else if (userData.role === 'doctor') {
        const doctorData = userData.additionalData as Partial<DoctorData>;
        // Ensure required fields are present
        if (doctorData.specialization && doctorData.license_number && doctorData.department) {
          await supabase
            .from('doctors')
            .insert({
              id: data.user.id,
              specialization: doctorData.specialization,
              license_number: doctorData.license_number,
              department: doctorData.department,
              phone: doctorData.phone,
              available_hours: doctorData.available_hours || {}
            });
        }
      }
    }

    set({ 
      user: data.user,
      session: data.session,
      isAuthenticated: !!data.user,
      isLoading: false 
    });

    if (data.user) {
      await get().fetchProfile();
    }

    return {};
  },

  signOut: async () => {
    await supabase.auth.signOut();
    set({ 
      user: null,
      session: null,
      profile: null,
      isAuthenticated: false 
    });
  },

  fetchProfile: async () => {
    const { user } = get();
    if (!user) return;

    const { data } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', user.id)
      .single();

    if (data) {
      set({ profile: data });
    }
  },

  initialize: async () => {
    set({ isLoading: true });

    // Set up auth state listener
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        set({ 
          session,
          user: session?.user ?? null,
          isAuthenticated: !!session?.user 
        });

        if (session?.user) {
          setTimeout(() => {
            get().fetchProfile();
          }, 0);
        } else {
          set({ profile: null });
        }
      }
    );

    // Check for existing session
    const { data: { session } } = await supabase.auth.getSession();
    set({ 
      session,
      user: session?.user ?? null,
      isAuthenticated: !!session?.user,
      isLoading: false 
    });

    if (session?.user) {
      await get().fetchProfile();
    }

    // Return cleanup function but don't return it from initialize
    // Store the unsubscribe function for later cleanup if needed
    subscription.unsubscribe;
  },
}));