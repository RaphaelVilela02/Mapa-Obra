-- Papel "Chefia (só consulta)": garante que esse papel não envia fotos nem marca NC como corrigida.
create or replace function private.pode_foto() returns boolean language sql stable security definer set search_path to 'public' as $$ select exists(select 1 from public.obra_membros where email=lower(auth.jwt()->>'email') and papel in ('admin','fiscal','empreiteira')) $$;
drop policy if exists fotos_upload on storage.objects;
create policy fotos_upload on storage.objects for insert to authenticated with check (bucket_id='fotos' and (select private.pode_foto()));
drop policy if exists fotos_apagar on storage.objects;
create policy fotos_apagar on storage.objects for delete to authenticated using (bucket_id='fotos' and (select private.pode_foto()));
drop policy if exists cmt_ins on public.comentarios;
create policy cmt_ins on public.comentarios for insert to authenticated with check ((select private.is_fiscal(obra)) or ((select private.papel(obra))='empreiteira' and fase='depois'));
create or replace function public.nc_corrigir(p_id uuid, p_texto text) returns void language plpgsql security definer set search_path to 'public' as $f$
declare v_obra text; v_nome text; v_now bigint := (extract(epoch from now())*1000)::bigint;
begin
  select obra into v_obra from public.ncs where id=p_id;
  select coalesce(nome,email) into v_nome from public.obra_membros where obra=v_obra and email=lower(auth.jwt()->>'email') and papel<>'chefia';
  if v_nome is null then raise exception 'sem permissao' using errcode='42501'; end if;
  update public.ncs set status='Corrigida', corrigida_em=v_now, corrigida_por=v_nome, correcao=coalesce(p_texto,''), em=v_now where id=p_id and status='Aberta';
end $f$;
