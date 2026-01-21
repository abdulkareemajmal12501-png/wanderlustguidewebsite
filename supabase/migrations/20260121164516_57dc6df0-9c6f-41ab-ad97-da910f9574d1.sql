-- Fix 1: Create a public view for guides that excludes PII
CREATE VIEW public.guides_public AS
SELECT 
  id, 
  user_id, 
  name, 
  location, 
  experience_years, 
  rating, 
  reviews_count, 
  languages, 
  specialties, 
  avatar_url, 
  is_available, 
  bio, 
  signature_url,
  created_at, 
  updated_at, 
  is_verified
FROM public.guides
WHERE is_verified = true;

-- Enable RLS on the view (views inherit from base table)
GRANT SELECT ON public.guides_public TO anon, authenticated;

-- Fix 2: Make storage bucket private
UPDATE storage.buckets 
SET public = false 
WHERE id = 'user-uploads';

-- Fix 3: Add SELECT policy for storage (owner access only)
CREATE POLICY "Users can view own files"
ON storage.objects FOR SELECT
TO authenticated
USING (bucket_id = 'user-uploads' AND auth.uid()::text = (storage.foldername(name))[1]);

-- Fix 4: Add explicit UPDATE/DELETE policies for contact_messages
CREATE POLICY "Prevent all updates to contact messages"
ON public.contact_messages FOR UPDATE
TO authenticated, anon
USING (false);

CREATE POLICY "Only admins can delete contact messages"
ON public.contact_messages FOR DELETE
TO authenticated
USING (public.has_role(auth.uid(), 'admin'));

-- Fix 5: Update update_updated_at_column function to have fixed search_path
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS trigger
LANGUAGE plpgsql
SET search_path = public
AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;