import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import type { Destination } from './useDestinations';

export function useDestination(id: string | undefined) {
  return useQuery({
    queryKey: ['destination', id],
    queryFn: async () => {
      if (!id) throw new Error('No destination ID provided');
      const { data, error } = await supabase
        .from('destinations')
        .select('*')
        .eq('id', id)
        .single();

      if (error) throw error;
      return data as Destination;
    },
    enabled: !!id,
  });
}
