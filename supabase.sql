-- ============================================================
-- CASO REVIVIR · tabla propia, sin tocar las tablas existentes
-- Pegar en Supabase → SQL Editor → Run
-- Todo lleva el prefijo revivir_ para no mezclarse con lo demás.
-- ============================================================

create table if not exists public.revivir_respuestas (
  id          bigint generated always as identity primary key,
  created_at  timestamptz not null default now(),
  sesion      text not null default 'demo' check (char_length(sesion) between 1 and 40),
  nombre      text not null check (char_length(nombre) between 1 and 40),
  rol         text not null check (rol in ('Preinscrito','Preinscrita','Padre de familia','Madre de familia')),
  p1 smallint check (p1 between 0 and 2),
  p2 smallint check (p2 between 0 and 2),
  p3 smallint check (p3 between 0 and 2),
  p4 smallint check (p4 between 0 and 2),
  p5 smallint check (p5 between 0 and 2),
  p6 smallint check (p6 between 0 and 2),
  j1 text check (char_length(j1) <= 400),
  j2 text check (char_length(j2) <= 400),
  j3 text check (char_length(j3) <= 400),
  j4 text check (char_length(j4) <= 400),
  j5 text check (char_length(j5) <= 400),
  j6 text check (char_length(j6) <= 400)
);

create index if not exists revivir_respuestas_sesion_idx
  on public.revivir_respuestas (sesion, created_at);

-- Seguridad: con la clave publicable solo se puede INSERTAR y LEER.
-- Nadie puede editar ni borrar desde la página.
alter table public.revivir_respuestas enable row level security;

drop policy if exists revivir_insert on public.revivir_respuestas;
create policy revivir_insert on public.revivir_respuestas
  for insert to anon with check (true);

drop policy if exists revivir_select on public.revivir_respuestas;
create policy revivir_select on public.revivir_respuestas
  for select to anon using (true);

revoke all on public.revivir_respuestas from anon;
grant insert, select on public.revivir_respuestas to anon;

-- ------------------------------------------------------------
-- Consultas útiles (ejecutar cuando quieras, no hacen falta para montar)
-- ------------------------------------------------------------
-- Ver todo lo de una sesión:
--   select * from public.revivir_respuestas where sesion = 'demo' order by created_at;
-- Borrar las pruebas de una sesión (desde el SQL Editor sí se puede):
--   delete from public.revivir_respuestas where sesion = 'demo';
