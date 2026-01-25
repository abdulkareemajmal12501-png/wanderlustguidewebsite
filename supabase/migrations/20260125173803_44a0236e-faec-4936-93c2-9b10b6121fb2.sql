-- Create a function to update profile when user email changes
CREATE OR REPLACE FUNCTION public.handle_user_updated()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  -- Update the profile with the new email if it changed
  IF NEW.email IS DISTINCT FROM OLD.email AND NEW.email IS NOT NULL THEN
    UPDATE public.profiles 
    SET email = NEW.email, updated_at = now()
    WHERE id = NEW.id;
  END IF;
  
  -- Update phone if it changed
  IF NEW.phone IS DISTINCT FROM OLD.phone THEN
    UPDATE public.profiles 
    SET phone = NEW.phone, updated_at = now()
    WHERE id = NEW.id;
  END IF;
  
  -- Update name from metadata if changed
  IF NEW.raw_user_meta_data ->> 'full_name' IS DISTINCT FROM OLD.raw_user_meta_data ->> 'full_name' 
     AND NEW.raw_user_meta_data ->> 'full_name' IS NOT NULL THEN
    UPDATE public.profiles 
    SET full_name = NEW.raw_user_meta_data ->> 'full_name', updated_at = now()
    WHERE id = NEW.id;
  END IF;
  
  RETURN NEW;
END;
$$;

-- Create trigger on auth.users for updates
CREATE TRIGGER on_auth_user_updated
  AFTER UPDATE ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_user_updated();