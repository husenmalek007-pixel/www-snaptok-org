
-- Restrict profile visibility
DROP POLICY IF EXISTS "Profiles are viewable by everyone signed in" ON public.profiles;
CREATE POLICY "Users view own profile" ON public.profiles
  FOR SELECT TO authenticated
  USING (auth.uid() = id OR public.has_role(auth.uid(), 'admin'::app_role));

-- Downloads: restrict writes
CREATE POLICY "Users insert own downloads" ON public.downloads
  FOR INSERT TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Admins update downloads" ON public.downloads
  FOR UPDATE TO authenticated
  USING (public.has_role(auth.uid(), 'admin'::app_role))
  WITH CHECK (public.has_role(auth.uid(), 'admin'::app_role));

CREATE POLICY "Admins delete downloads" ON public.downloads
  FOR DELETE TO authenticated
  USING (public.has_role(auth.uid(), 'admin'::app_role));
