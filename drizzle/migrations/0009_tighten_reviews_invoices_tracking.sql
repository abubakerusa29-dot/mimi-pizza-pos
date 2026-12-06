CREATE OR REPLACE FUNCTION public.track_order(_order_no integer)
 RETURNS TABLE(order_no integer, order_type text, status text, created_at timestamp with time zone, rider text, dispatched_at timestamp with time zone)
 LANGUAGE sql STABLE SECURITY DEFINER SET search_path TO 'public'
AS $$
  SELECT i.order_no, i.order_type, i.status, i.created_at,
         CASE WHEN i.rider IS NULL OR i.rider = '' THEN NULL ELSE 'assigned' END,
         i.dispatched_at
  FROM public.pos_invoices i
  WHERE i.order_no = _order_no AND i.order_type <> 'Dine-in'
    AND i.created_at > now() - interval '3 days'
  ORDER BY i.created_at DESC LIMIT 1
$$;

DROP POLICY IF EXISTS "Signed-in staff add invoices" ON public.pos_invoices;
DROP POLICY IF EXISTS "Signed-in staff read invoices" ON public.pos_invoices;
DROP POLICY IF EXISTS "Signed-in staff update invoices" ON public.pos_invoices;
CREATE POLICY "Staff add invoices" ON public.pos_invoices FOR INSERT TO authenticated
  WITH CHECK ((select public.has_role((select auth.uid()), 'admin')) OR (select public.has_role((select auth.uid()), 'staff')));
CREATE POLICY "Staff read invoices" ON public.pos_invoices FOR SELECT TO authenticated
  USING ((select public.has_role((select auth.uid()), 'admin')) OR (select public.has_role((select auth.uid()), 'staff')));
CREATE POLICY "Staff update invoices" ON public.pos_invoices FOR UPDATE TO authenticated
  USING ((select public.has_role((select auth.uid()), 'admin')) OR (select public.has_role((select auth.uid()), 'staff')))
  WITH CHECK ((select public.has_role((select auth.uid()), 'admin')) OR (select public.has_role((select auth.uid()), 'staff')));

DROP POLICY IF EXISTS "Anyone can add a review" ON public.reviews;
DROP POLICY IF EXISTS "Staff delete reviews" ON public.reviews;
DROP POLICY IF EXISTS "Staff read reviews" ON public.reviews;
DROP POLICY IF EXISTS "Staff update reviews" ON public.reviews;
CREATE POLICY "Anyone can add a valid review" ON public.reviews FOR INSERT TO anon, authenticated
  WITH CHECK (rating BETWEEN 1 AND 5 AND length(btrim(name)) BETWEEN 1 AND 80
    AND length(phone) BETWEEN 7 AND 20 AND length(btrim(comment)) BETWEEN 1 AND 1000
    AND length(invoice_no) <= 20 AND length(service) <= 40
    AND hidden = false AND starred = false AND reply = '');
CREATE POLICY "Staff read reviews" ON public.reviews FOR SELECT TO authenticated
  USING ((select public.has_role((select auth.uid()), 'admin')) OR (select public.has_role((select auth.uid()), 'staff')));
CREATE POLICY "Staff update reviews" ON public.reviews FOR UPDATE TO authenticated
  USING ((select public.has_role((select auth.uid()), 'admin')) OR (select public.has_role((select auth.uid()), 'staff')))
  WITH CHECK ((select public.has_role((select auth.uid()), 'admin')) OR (select public.has_role((select auth.uid()), 'staff')));
CREATE POLICY "Staff delete reviews" ON public.reviews FOR DELETE TO authenticated
  USING ((select public.has_role((select auth.uid()), 'admin')) OR (select public.has_role((select auth.uid()), 'staff')));