CREATE TABLE public.backlink_scans (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  scanned_at timestamptz NOT NULL DEFAULT now(),
  scanned_by uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  target_domain text NOT NULL,
  total_backlinks integer NOT NULL DEFAULT 0,
  total_ref_domains integer NOT NULL DEFAULT 0,
  authority_score integer,
  flagged_count integer NOT NULL DEFAULT 0,
  notes text
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.backlink_scans TO authenticated;
GRANT ALL ON public.backlink_scans TO service_role;
ALTER TABLE public.backlink_scans ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Admins manage backlink_scans" ON public.backlink_scans
  FOR ALL TO authenticated
  USING (public.has_role(auth.uid(), 'admin'))
  WITH CHECK (public.has_role(auth.uid(), 'admin'));

CREATE TABLE public.flagged_backlinks (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  scan_id uuid NOT NULL REFERENCES public.backlink_scans(id) ON DELETE CASCADE,
  source_domain text NOT NULL,
  backlinks_count integer NOT NULL DEFAULT 0,
  authority_score integer,
  reasons text[] NOT NULL DEFAULT '{}',
  risk_score integer NOT NULL DEFAULT 0,
  disavow_line text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX flagged_backlinks_scan_id_idx ON public.flagged_backlinks(scan_id);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.flagged_backlinks TO authenticated;
GRANT ALL ON public.flagged_backlinks TO service_role;
ALTER TABLE public.flagged_backlinks ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Admins manage flagged_backlinks" ON public.flagged_backlinks
  FOR ALL TO authenticated
  USING (public.has_role(auth.uid(), 'admin'))
  WITH CHECK (public.has_role(auth.uid(), 'admin'));