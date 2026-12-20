-- AS Lift : table de sauvegarde (à coller dans Supabase > SQL Editor > Run)
create table if not exists public.as_lift_profils (
  user_id uuid primary key references auth.users on delete cascade,
  data jsonb not null,
  updated_at timestamptz not null default now()
);
alter table public.as_lift_profils enable row level security;
create policy "as lift lecture perso" on public.as_lift_profils for select using (auth.uid() = user_id);
create policy "as lift ajout perso" on public.as_lift_profils for insert with check (auth.uid() = user_id);
create policy "as lift maj perso" on public.as_lift_profils for update using (auth.uid() = user_id) with check (auth.uid() = user_id);
-- Droits des utilisateurs connectés (nécessaire sur les projets récents ; les règles ci-dessus limitent chacun à sa ligne)
grant select, insert, update on table public.as_lift_profils to authenticated;
