import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { Tables } from '@/integrations/supabase/types';

export type Guide = Tables<'guides'>;

export function useGuides() {
  return useQuery({
    queryKey: ['guides'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('guides')
        .select('*')
        .order('rating', { ascending: false });

      if (error) throw error;
      return data;
    },
  });
}

export function useAvailableGuides() {
  return useQuery({
    queryKey: ['guides', 'available'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('guides')
        .select('*')
        .eq('is_available', true)
        .order('rating', { ascending: false });

      if (error) throw error;
      return data;
    },
  });
}
