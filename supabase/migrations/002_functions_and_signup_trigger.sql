create or replace function public.resolve_referral(p_code text)
returns uuid language sql stable security definer set search_path = '' as $$
  select r.partner_id
  from public.referral_codes r
  join public.partners p on p.id = r.partner_id
  where r.code = lower(trim(p_code))
    and r.status = 'active'
    and p.status = 'active'
    and (r.expires_at is null or r.expires_at > now())
  limit 1;
$$;
revoke all on function public.resolve_referral(text) from public;
grant execute on function public.resolve_referral(text) to anon, authenticated, service_role;

create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = '' as $$
begin
  insert into public.profiles (id, display_name, privacy_consent_at, referred_by_partner_id)
  values (
    new.id,
    left(nullif(trim(new.raw_user_meta_data->>'display_name'), ''), 80),
    case when (new.raw_user_meta_data->>'privacy_consent') = 'true' then now() end,
    public.resolve_referral(new.raw_user_meta_data->>'referral_code')
  );
  return new;
end;
$$;
revoke all on function public.handle_new_user() from public, anon, authenticated;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

create or replace function public.touch_updated_at()
returns trigger language plpgsql set search_path = '' as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger roadmap_steps_touch before update on public.roadmap_steps
  for each row execute function public.touch_updated_at();
create trigger career_progress_touch before update on public.career_resource_progress
  for each row execute function public.touch_updated_at();

create or replace function public.is_admin()
returns boolean language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.admin_users where user_id = (select auth.uid()));
$$;
revoke all on function public.is_admin() from public, anon;
grant execute on function public.is_admin() to authenticated;

create or replace function public.admin_stats()
returns jsonb language plpgsql stable security definer set search_path = '' as $$
begin
  if not public.is_admin() then
    raise exception 'forbidden' using errcode = '42501';
  end if;
  return jsonb_build_object(
    'users', (select count(*) from public.profiles),
    'sessions_started', (select count(*) from public.discovery_sessions),
    'sessions_completed', (select count(*) from public.discovery_sessions where status = 'completed'),
    'recommendations', (select count(*) from public.recommendations),
    'roadmaps_started', (select count(*) from public.roadmaps),
    'by_partner', coalesce((
      select jsonb_agg(jsonb_build_object('partner', p.name, 'registrations', c.n))
      from (select referred_by_partner_id, count(*) as n from public.profiles
            where referred_by_partner_id is not null group by 1) c
      join public.partners p on p.id = c.referred_by_partner_id
    ), '[]'::jsonb)
  );
end;
$$;
revoke all on function public.admin_stats() from public, anon;
grant execute on function public.admin_stats() to authenticated;
