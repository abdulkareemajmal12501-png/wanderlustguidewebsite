-- Fix: Restrict direct SELECT access to guides table to protect email/phone PII
-- Users should access public guide info through the guides_public view instead

-- Drop the existing overly permissive SELECT policy
DROP POLICY IF EXISTS "Anyone can view verified guides" ON public.guides;

-- Create a more restrictive policy: only the guide owner or admins can SELECT from base table
-- This protects email and phone fields from public exposure
CREATE POLICY "Only owner and admins can view guide details"
ON public.guides
FOR SELECT
USING (
  auth.uid() = user_id 
  OR has_role(auth.uid(), 'admin'::app_role)
);