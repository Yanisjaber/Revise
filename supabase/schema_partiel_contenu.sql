-- Contenu de l'onglet Partiel > Matières : cours, évaluations blanches et corrigés. Rejouable.
-- À exécuter avant les fichiers data_partiel_<matière>.sql.
-- Une ligne par cours (kind = 'cours', id = 'calc1-2') ou par évaluation (kind = 'eval', id = 'calc1-1').
-- La colonne data contient le contenu (HTML, questions, exercices) ; la progression de l'étudiant est ailleurs (table state, clé 'partiel').

create table if not exists public.partiel_contenu (
  user_id    uuid        not null default auth.uid() references auth.users(id) on delete cascade,
  kind       text        not null check (kind in ('cours', 'eval')),
  id         text        not null,
  matiere    text        not null,
  ordre      int         not null default 0,
  data       jsonb       not null,
  updated_at timestamptz not null default now(),
  primary key (user_id, kind, id)
);
create index if not exists partiel_contenu_matiere_idx on public.partiel_contenu (user_id, kind, matiere, ordre);

-- Sécurité : accès limité aux lignes de l'utilisateur.
alter table public.partiel_contenu enable row level security;
drop policy if exists "partiel_contenu_select_own" on public.partiel_contenu;
drop policy if exists "partiel_contenu_insert_own" on public.partiel_contenu;
drop policy if exists "partiel_contenu_update_own" on public.partiel_contenu;
drop policy if exists "partiel_contenu_delete_own" on public.partiel_contenu;
create policy "partiel_contenu_select_own" on public.partiel_contenu for select to authenticated using (auth.uid() = user_id);
create policy "partiel_contenu_insert_own" on public.partiel_contenu for insert to authenticated with check (auth.uid() = user_id);
create policy "partiel_contenu_update_own" on public.partiel_contenu for update to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "partiel_contenu_delete_own" on public.partiel_contenu for delete to authenticated using (auth.uid() = user_id);

revoke all on public.partiel_contenu from anon;
grant select, insert, update, delete on public.partiel_contenu to authenticated;
