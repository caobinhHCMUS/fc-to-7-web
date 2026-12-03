insert into public.club_settings (id, club_name, club_description, primary_color, facebook_url, instagram_url)
values (
  '00000000-0000-4000-8000-000000000999',
  'FOOTBALL CLUB',
  'A club built on hard work, togetherness, and a love for the game.',
  '#e23b32',
  'https://facebook.com',
  'https://instagram.com'
)
on conflict (id) do nothing;

insert into public.players
  (id, full_name, nickname, slug, shirt_number, position, date_of_birth, height_cm, preferred_foot, biography, achievements, avatar_url, is_featured)
values
  ('00000000-0000-4000-8000-000000000001', 'Mateo Alvarez', 'El Rayo', 'mateo-alvarez', 9, 'Forward', '2001-04-18', 182, 'Right', 'A fearless forward with a sharp first touch and an instinct for finding space. Mateo brings relentless energy to the front line and plays every minute for the badge.', null, 'https://images.unsplash.com/photo-1521412644187-c49fa049e84d?auto=format&fit=crop&w=900&q=85', true),
  ('00000000-0000-4000-8000-000000000002', 'Jordan Okafor', 'Jo', 'jordan-okafor', 1, 'Goalkeeper', '1998-09-11', 190, 'Right', 'Calm under pressure and vocal in the box, Jordan sets the standard from the back.', null, 'https://images.unsplash.com/photo-1517466787929-bc90951d0974?auto=format&fit=crop&w=900&q=85', true),
  ('00000000-0000-4000-8000-000000000003', 'Luca Bennett', null, 'luca-bennett', 4, 'Defender', '2000-02-02', 185, 'Left', 'An intelligent defender who reads the game early and never shies away from a challenge.', null, 'https://images.unsplash.com/photo-1518604666860-9ed391f76460?auto=format&fit=crop&w=900&q=85', false),
  ('00000000-0000-4000-8000-000000000004', 'Andre Silva', 'Dre', 'andre-silva', 8, 'Midfielder', '1999-06-26', 178, 'Right', 'A composed, hard-working midfielder who connects the team.', null, 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=900&q=85', true),
  ('00000000-0000-4000-8000-000000000005', 'Noah Williams', null, 'noah-williams', 11, 'Forward', '2002-11-09', 176, 'Left', 'Direct, quick and full of confidence, Noah loves taking on defenders.', null, 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=900&q=85', false),
  ('00000000-0000-4000-8000-000000000006', 'Ethan Mensah', null, 'ethan-mensah', 5, 'Defender', '1997-12-03', 188, 'Right', 'Strong in the air and measured on the ball, Ethan brings composure to the defence.', null, 'https://images.unsplash.com/photo-1522778119026-d647f0596c20?auto=format&fit=crop&w=900&q=85', false),
  ('00000000-0000-4000-8000-000000000007', 'Kai Nakamura', 'K', 'kai-nakamura', 10, 'Midfielder', '2001-08-14', 174, 'Both', 'A creative spark between the lines, Kai brings close control and an eye for the decisive pass.', null, 'https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?auto=format&fit=crop&w=900&q=85', false),
  ('00000000-0000-4000-8000-000000000008', 'Samuel Costa', null, 'samuel-costa', 6, 'Midfielder', '1999-03-20', 181, 'Right', 'Disciplined and dependable, Samuel keeps the team balanced.', null, 'https://images.unsplash.com/photo-1526232761682-d26e03ac148e?auto=format&fit=crop&w=900&q=85', false)
on conflict (id) do nothing;

insert into public.gallery_albums (id, title, description, cover_image, created_at)
values
  ('00000000-0000-4000-8000-000000000101', 'Back to work', 'The squad puts in the hours at the training ground.', 'https://images.unsplash.com/photo-1522778119026-d647f0596c20?auto=format&fit=crop&w=1200&q=85', '2026-01-10T00:00:00Z'),
  ('00000000-0000-4000-8000-000000000102', 'Matchday energy', 'All the noise, colour, and emotion of matchday.', 'https://images.unsplash.com/photo-1521412644187-c49fa049e84d?auto=format&fit=crop&w=1200&q=85', '2026-01-05T00:00:00Z'),
  ('00000000-0000-4000-8000-000000000103', 'One squad', 'The people and moments that make this club.', 'https://images.unsplash.com/photo-1526232761682-d26e03ac148e?auto=format&fit=crop&w=1200&q=85', '2025-12-22T00:00:00Z')
on conflict (id) do nothing;

insert into public.gallery_photos (id, album_id, image_url, caption, created_at)
values
  ('00000000-0000-4000-8000-000000000201', '00000000-0000-4000-8000-000000000101', 'https://images.unsplash.com/photo-1522778119026-d647f0596c20?auto=format&fit=crop&w=1200&q=85', 'The work never stops', '2026-01-10T00:00:00Z'),
  ('00000000-0000-4000-8000-000000000202', '00000000-0000-4000-8000-000000000102', 'https://images.unsplash.com/photo-1521412644187-c49fa049e84d?auto=format&fit=crop&w=1200&q=85', 'Ready for the whistle', '2026-01-05T00:00:00Z'),
  ('00000000-0000-4000-8000-000000000203', '00000000-0000-4000-8000-000000000103', 'https://images.unsplash.com/photo-1526232761682-d26e03ac148e?auto=format&fit=crop&w=1200&q=85', 'Together, always', '2025-12-22T00:00:00Z'),
  ('00000000-0000-4000-8000-000000000204', '00000000-0000-4000-8000-000000000101', 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=1200&q=85', 'Focused on the details', '2025-12-16T00:00:00Z'),
  ('00000000-0000-4000-8000-000000000205', '00000000-0000-4000-8000-000000000102', 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=1200&q=85', 'The beautiful game', '2025-12-09T00:00:00Z')
on conflict (id) do nothing;
