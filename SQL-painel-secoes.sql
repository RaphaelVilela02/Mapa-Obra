-- Mapa da Obra — novas seções do painel (Projetos, Ensaios e laudos, Comunicações, Prazos)
create table if not exists public.projetos(id uuid primary key default gen_random_uuid(), obra text not null default 'gbm', disciplina text not null, codigo text, titulo text not null, revisao text, data date, arquivo text, tamanho bigint, obsoleta boolean not null default false, obs text, por text, em bigint);
create table if not exists public.ensaios(id uuid primary key default gen_random_uuid(), obra text not null default 'gbm', tipo text not null, descricao text, local text, data date, resultado text not null default 'Pendente', validade date, responsavel text, arquivo text, obs text, por text, em bigint);
create table if not exists public.comunicacoes(id uuid primary key default gen_random_uuid(), obra text not null default 'gbm', numero int, tipo text not null, data date, assunto text not null, texto text, destinatario text, prazo date, status text not null default 'Aberta', resposta text, respondida_em date, arquivo text, por text, em bigint);
create table if not exists public.prazos(id uuid primary key default gen_random_uuid(), obra text not null default 'gbm', titulo text not null, data date not null, tipo text, obs text, feito boolean not null default false, por text, em bigint);
do $$ declare t text; begin foreach t in array array['projetos','ensaios','comunicacoes','prazos'] loop
 execute format('alter table public.%I enable row level security',t);
 execute format('drop policy if exists le_%1$s on public.%1$I',t);
 execute format('create policy le_%1$s on public.%1$I for select to authenticated using ((select private.is_membro()))',t);
 execute format('drop policy if exists escreve_%1$s on public.%1$I',t);
 execute format('create policy escreve_%1$s on public.%1$I for all to authenticated using ((select private.is_fiscal())) with check ((select private.is_fiscal()))',t);
end loop; end $$;
insert into storage.buckets(id,name,public,file_size_limit) values('docs','docs',false,52428800) on conflict (id) do nothing;
drop policy if exists docs_ver on storage.objects;
create policy docs_ver on storage.objects for select to authenticated using (bucket_id='docs' and (select private.is_membro()));
drop policy if exists docs_upload on storage.objects;
create policy docs_upload on storage.objects for insert to authenticated with check (bucket_id='docs' and (select private.is_fiscal()));
drop policy if exists docs_apagar on storage.objects;
create policy docs_apagar on storage.objects for delete to authenticated using (bucket_id='docs' and (select private.is_fiscal()));
