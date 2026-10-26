-- Ejecutar desde una conexión administrativa. Todo se revierte: no crea
-- cuentas de Clerk ni conserva datos de prueba en el proyecto.
begin;
set local role authenticated;
select set_config('request.jwt.claims', '{"sub":"user_CommunityTestA20261025","iss":"https://nice-ram-6613.clerk.accounts.dev","role":"authenticated"}', true);
insert into public.profiles (display_name) values ('Prueba A');
insert into public.reviews (google_place_id,rating,comment) values ('community_rls_test_20261025',5,'Comentario de prueba A');

do $$
begin
  begin
    insert into public.reviews (google_place_id,rating,comment) values ('community_rls_test_20261025',4,'Duplicado');
    raise exception 'FAIL: se permitió una reseña duplicada';
  exception when unique_violation then null; end;
  begin
    insert into public.reviews (google_place_id,rating,comment) values ('community_rls_test_invalid',6,'Calificación inválida');
    raise exception 'FAIL: se permitió una calificación fuera de rango';
  exception when check_violation then null; end;
  begin
    update public.reviews set user_id = 'user_CommunityTestB20261025' where google_place_id = 'community_rls_test_20261025';
    raise exception 'FAIL: se permitió cambiar el autor';
  exception when insufficient_privilege then null; end;
  begin
    update public.reviews set google_place_id = 'otro_lugar' where google_place_id = 'community_rls_test_20261025';
    raise exception 'FAIL: se permitió cambiar el lugar de la reseña';
  exception when insufficient_privilege then null; end;
end $$;

select set_config('request.jwt.claims', '{"sub":"user_CommunityTestB20261025","iss":"https://nice-ram-6613.clerk.accounts.dev","role":"authenticated"}', true);
insert into public.profiles (display_name) values ('Prueba B');
do $$
declare affected integer;
begin
  update public.reviews set comment = 'Edición ajena' where user_id = 'user_CommunityTestA20261025';
  get diagnostics affected = row_count;
  if affected <> 0 then raise exception 'FAIL: se permitió editar una reseña ajena'; end if;
  delete from public.reviews where user_id = 'user_CommunityTestA20261025';
  get diagnostics affected = row_count;
  if affected <> 0 then raise exception 'FAIL: se permitió borrar una reseña ajena'; end if;
  update public.profiles set display_name = 'Identidad ajena' where user_id = 'user_CommunityTestA20261025';
  get diagnostics affected = row_count;
  if affected <> 0 then raise exception 'FAIL: se permitió editar un perfil ajeno'; end if;
end $$;

set local role anon;
select set_config('request.jwt.claims', '{}', true);
do $$
begin
  if (select count(*) from public.profiles where user_id = 'user_CommunityTestB20261025') <> 0 then
    raise exception 'FAIL: se expuso un perfil sin reseñas';
  end if;
  if (select count(*) from public.reviews r join public.profiles p on p.user_id = r.user_id where r.google_place_id = 'community_rls_test_20261025') <> 1 then
    raise exception 'FAIL: el invitado no puede leer la reseña y su nombre público';
  end if;
  begin
    insert into public.reviews (google_place_id,rating,comment) values ('community_rls_test_anon',5,'No debe publicarse');
    raise exception 'FAIL: un invitado pudo publicar';
  exception when insufficient_privilege then null; end;
end $$;

set local role authenticated;
select set_config('request.jwt.claims', '{"sub":"user_CommunityTestB20261025","iss":"https://otra-instancia.clerk.accounts.dev","role":"authenticated"}', true);
do $$
begin
  begin
    insert into public.reviews (google_place_id,rating,comment) values ('community_rls_test_issuer',5,'Instancia equivocada');
    raise exception 'FAIL: se aceptó otra instancia de autenticación';
  exception when insufficient_privilege then null; end;
end $$;

select set_config('request.jwt.claims', '{"sub":"user_CommunityTestB20261025","iss":"https://nice-ram-6613.clerk.accounts.dev","role":"authenticated"}', true);
insert into public.reviews (google_place_id,rating,comment) values ('community_rls_test_20261025',3,'Comentario de prueba B');
update public.profiles set display_name = 'Nombre actualizado' where user_id = 'user_CommunityTestB20261025';
update public.reviews set comment = 'Comentario actualizado' where user_id = 'user_CommunityTestB20261025';
do $$
begin
  if not exists (select 1 from public.community_rating_stats(array['community_rls_test_20261025']) where review_count = 2 and rating_avg = 4) then
    raise exception 'FAIL: promedio o contador incorrectos';
  end if;
  if not exists (select 1 from public.profiles where user_id = 'user_CommunityTestB20261025' and display_name = 'Nombre actualizado') then
    raise exception 'FAIL: no se pudo editar el perfil propio';
  end if;
  if not exists (select 1 from public.reviews where user_id = 'user_CommunityTestB20261025' and comment = 'Comentario actualizado') then
    raise exception 'FAIL: no se pudo editar la reseña propia';
  end if;
end $$;
delete from public.reviews where user_id = 'user_CommunityTestB20261025';
do $$
begin
  if not exists (select 1 from public.community_rating_stats(array['community_rls_test_20261025']) where review_count = 1 and rating_avg = 5) then
    raise exception 'FAIL: no se pudo eliminar la reseña propia';
  end if;
end $$;
rollback;
select 'PASS: propietarios, invitados, emisor, validación, unicidad, perfiles, reseñas y agregados; sin datos persistidos' as result;
