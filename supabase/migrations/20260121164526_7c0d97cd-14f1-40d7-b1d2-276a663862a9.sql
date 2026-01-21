-- Fix the SECURITY DEFINER view issue by dropping and recreating with security_invoker = true
DROP VIEW IF EXISTS public.guides_public;

CREATE VIEW public.guides_public
WITH (security_invoker = true)
AS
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

-- Re-grant access
GRANT SELECT ON public.guides_public TO anon, authenticated;