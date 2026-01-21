import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';

// Public guide type excluding PII (email, phone)
export interface GuidePublic {
  id: string;
  user_id: string | null;
  name: string;
  location: string;
  experience_years: number;
  rating: number | null;
  reviews_count: number | null;
  languages: string[] | null;
  specialties: string[] | null;
  avatar_url: string | null;
  is_available: boolean | null;
  bio: string | null;
  signature_url: string | null;
  created_at: string;
  updated_at: string;
  is_verified: boolean | null;
}

export function useGuides() {
  return useQuery({
    queryKey: ['guides_public'],
    queryFn: async () => {
      // Use the public view that excludes email and phone
      const { data, error } = await supabase
        .from('guides_public')
        .select('*')
        .order('rating', { ascending: false });

      if (error) throw error;
      return data as GuidePublic[];
    },
  });
}

export function useAvailableGuides() {
  return useQuery({
    queryKey: ['guides_public', 'available'],
    queryFn: async () => {
      // Use the public view that excludes email and phone
      const { data, error } = await supabase
        .from('guides_public')
        .select('*')
        .eq('is_available', true)
        .order('rating', { ascending: false });

      if (error) throw error;
      return data as GuidePublic[];
    },
  });
}
