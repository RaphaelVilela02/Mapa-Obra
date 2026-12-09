-- Mapa da Obra: só o fiscal libera itens, abre/fecha NC e recebe ambientes.
-- A empreiteira (membros.papel = 'empreiteira') só envia foto da correção e marca a NC como corrigida.
drop policy if exists escreve_lib_ins on public.liberacoes;
drop policy if exists escreve_lib_upd on public.liberacoes;
drop policy if exists escreve_lib_del on public.liberacoes;
create policy escreve_lib_ins on public.liberacoes for insert to authenticated with check ((select private.is_fiscal()));
create policy escreve_lib_upd on public.liberacoes for update to authenticated using ((select private.is_fiscal())) with check ((select private.is_fiscal()));
create policy escreve_lib_del on public.liberacoes for delete to authenticated using ((select private.is_fiscal()));
drop policy if exists escreve_ncs on public.ncs;
create policy escreve_ncs on public.ncs for all to authenticated using ((select private.is_fiscal())) with check ((select private.is_fiscal()));
drop policy if exists escreve_rec on public.recebimentos;
create policy escreve_rec on public.recebimentos for all to authenticated using ((select private.is_fiscal())) with check ((select private.is_fiscal()));
drop policy if exists escreve_cmt on public.comentarios;
drop policy if exists escreve_cmt_upd on public.comentarios;
drop policy if exists escreve_cmt_del on public.comentarios;
create policy escreve_cmt on public.comentarios for insert to authenticated with check ((select private.is_fiscal()) or ((select private.is_membro()) and fase='depois' and tipo='nota'));
create policy escreve_cmt_upd on public.comentarios for update to authenticated using ((select private.is_fiscal())) with check ((select private.is_fiscal()));
create policy escreve_cmt_del on public.comentarios for delete to authenticated using ((select private.is_fiscal()));
drop policy if exists fotos_apagar on storage.objects;
create policy fotos_apagar on storage.objects for delete to authenticated using (bucket_id='fotos' and (select private.is_fiscal()));

-- Para cadastrar uma pessoa da empreiteira (troque o e-mail, o nome e a empresa):
-- insert into public.membros (email, nome, papel, empresa)
-- values ('fulano@construtora.com.br', 'Fulano de Tal', 'empreiteira', 'Construtora X');
