import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';
import { Tables } from '@/integrations/supabase/types';

export type TripRequest = Tables<'trip_requests'> & {
  destination?: Tables<'destinations'> | null;
  guide?: Tables<'guides'> | null;
};

export function useMyTripRequests() {
  const { user } = useAuth();

  return useQuery({
    queryKey: ['trip_requests', 'my', user?.id],
    queryFn: async () => {
      if (!user) return [];
      
      const { data, error } = await supabase
        .from('trip_requests')
        .select(`
          *,
          destination:destinations(*),
          guide:guides(*)
        `)
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });

      if (error) throw error;
      return data as TripRequest[];
    },
    enabled: !!user,
  });
}

export function useGuideRequests() {
  const { user, role } = useAuth();

  return useQuery({
    queryKey: ['trip_requests', 'guide', user?.id],
    queryFn: async () => {
      if (!user || role !== 'guide') return [];

      // First get guide record
      const { data: guide } = await supabase
        .from('guides')
        .select('id')
        .eq('user_id', user.id)
        .maybeSingle();

      if (!guide) return [];

      const { data, error } = await supabase
        .from('trip_requests')
        .select(`
          *,
          destination:destinations(*)
        `)
        .eq('guide_id', guide.id)
        .order('created_at', { ascending: false });

      if (error) throw error;
      return data as TripRequest[];
    },
    enabled: !!user && role === 'guide',
  });
}

interface CreateTripRequestData {
  destination_id: string;
  destination_name: string;
  guide_id?: string;
  start_date: string;
  end_date: string;
  travelers_count?: number;
  special_requests?: string;
}

export function useCreateTripRequest() {
  const queryClient = useQueryClient();
  const { user } = useAuth();

  return useMutation({
    mutationFn: async (data: CreateTripRequestData) => {
      if (!user) throw new Error('Must be logged in');

      const { data: result, error } = await supabase
        .from('trip_requests')
        .insert({
          user_id: user.id,
          destination_id: data.destination_id,
          destination_name: data.destination_name,
          guide_id: data.guide_id || null,
          start_date: data.start_date,
          end_date: data.end_date,
          travelers_count: data.travelers_count || 1,
          special_requests: data.special_requests || null,
        })
        .select()
        .single();

      if (error) throw error;
      return result;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['trip_requests'] });
    },
  });
}

export function useUpdateTripStatus() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, status, certificateUrl }: { id: string; status: 'approved' | 'rejected'; certificateUrl?: string }) => {
      const updateData: { status: string; approved_at?: string; certificate_url?: string } = { status };
      if (status === 'approved') {
        updateData.approved_at = new Date().toISOString();
        if (certificateUrl) {
          updateData.certificate_url = certificateUrl;
        }
      }

      const { error } = await supabase
        .from('trip_requests')
        .update(updateData)
        .eq('id', id);

      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['trip_requests'] });
    },
  });
}
