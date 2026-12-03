insert into public.club_settings (id, club_name, club_description, primary_color, facebook_url, instagram_url)
values (
  '00000000-0000-4000-8000-000000000999',
  'FC Tổ 7',
  'Câu lạc bộ bóng đá phong trào gắn kết anh em bằng tinh thần hết mình, fair-play và tình yêu với trái bóng tròn.',
  '#e23b32',
  'https://facebook.com',
  'https://instagram.com'
)
on conflict (id) do nothing;

insert into public.players
  (id, full_name, nickname, slug, shirt_number, position, date_of_birth, height_cm, preferred_foot, biography, achievements, avatar_url, is_featured)
values
  ('00000000-0000-4000-8000-000000000001', 'Mateo Alvarez', 'Tia Chớp', 'mateo-alvarez', 9, 'Forward', '2001-04-18', 182, 'Right', 'Một tiền đạo tốc độ, xử lý bóng gọn gàng và luôn biết cách chọn vị trí. Mateo mang đến nguồn năng lượng không ngơi nghỉ cho hàng công, luôn thi đấu hết mình vì màu áo.', null, 'https://images.unsplash.com/photo-1521412644187-c49fa049e84d?auto=format&fit=crop&w=900&q=85', true),
  ('00000000-0000-4000-8000-000000000002', 'Jordan Okafor', 'Jo', 'jordan-okafor', 1, 'Goalkeeper', '1998-09-11', 190, 'Right', 'Bình tĩnh trước áp lực, làm chủ khu vực cấm địa và luôn nhắc nhở đồng đội giữ cự ly. Jordan là chốt chặn đáng tin cậy, dẫn dắt đội bóng bằng sự tận tụy.', null, 'https://images.unsplash.com/photo-1517466787929-bc90951d0974?auto=format&fit=crop&w=900&q=85', true),
  ('00000000-0000-4000-8000-000000000003', 'Luca Bennett', null, 'luca-bennett', 4, 'Defender', '2000-02-02', 185, 'Left', 'Một hậu vệ đọc tình huống nhanh, quyết liệt trong tranh chấp và luôn sẵn sàng bọc lót cho đồng đội. Luca là điểm tựa chắc chắn nơi hàng thủ.', null, 'https://images.unsplash.com/photo-1518604666860-9ed391f76460?auto=format&fit=crop&w=900&q=85', false),
  ('00000000-0000-4000-8000-000000000004', 'Andre Silva', 'Dre', 'andre-silva', 8, 'Midfielder', '1999-06-26', 178, 'Right', 'Một tiền vệ điềm tĩnh, chăm chỉ và kết nối các tuyến. Nhãn quan cùng nền tảng thể lực bền bỉ giúp Andre trở thành nhịp cầu của cả đội.', null, 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=900&q=85', true),
  ('00000000-0000-4000-8000-000000000005', 'Noah Williams', null, 'noah-williams', 11, 'Forward', '2002-11-09', 176, 'Left', 'Nhanh nhẹn, tự tin và thích đột phá, Noah luôn sẵn sàng đối đầu hậu vệ đối phương để tạo ra khác biệt bên hành lang cánh.', null, 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=900&q=85', false),
  ('00000000-0000-4000-8000-000000000006', 'Ethan Mensah', null, 'ethan-mensah', 5, 'Defender', '1997-12-03', 188, 'Right', 'Không chiến tốt, xử lý bóng chắc chắn và giàu kinh nghiệm. Ethan mang đến sự điềm tĩnh cho khu vực trung tâm hàng phòng ngự.', null, 'https://images.unsplash.com/photo-1522778119026-d647f0596c20?auto=format&fit=crop&w=900&q=85', false),
  ('00000000-0000-4000-8000-000000000007', 'Kai Nakamura', 'K', 'kai-nakamura', 10, 'Midfielder', '2001-08-14', 174, 'Both', 'Nguồn sáng tạo giữa các tuyến, Kai sở hữu khả năng kiểm soát bóng khéo léo, ý tưởng nhanh và những đường chuyền mở ra cơ hội.', null, 'https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?auto=format&fit=crop&w=900&q=85', false),
  ('00000000-0000-4000-8000-000000000008', 'Samuel Costa', null, 'samuel-costa', 6, 'Midfielder', '1999-03-20', 181, 'Right', 'Kỷ luật, đáng tin cậy và luôn biết cách giữ cân bằng cho đội hình. Samuel làm tốt những điều cơ bản để cả đội vận hành trơn tru.', null, 'https://images.unsplash.com/photo-1526232761682-d26e03ac148e?auto=format&fit=crop&w=900&q=85', false)
on conflict (id) do nothing;

insert into public.gallery_albums (id, title, description, cover_image, created_at)
values
  ('00000000-0000-4000-8000-000000000101', 'Chăm chỉ trên sân tập', 'Cả đội miệt mài tập luyện, sẵn sàng cho trận đấu tiếp theo.', 'https://images.unsplash.com/photo-1522778119026-d647f0596c20?auto=format&fit=crop&w=1200&q=85', '2026-01-10T00:00:00Z'),
  ('00000000-0000-4000-8000-000000000102', 'Ngày ra sân', 'Không khí, sắc màu và cảm xúc trong ngày thi đấu.', 'https://images.unsplash.com/photo-1521412644187-c49fa049e84d?auto=format&fit=crop&w=1200&q=85', '2026-01-05T00:00:00Z'),
  ('00000000-0000-4000-8000-000000000103', 'Anh em một đội', 'Những con người và khoảnh khắc làm nên FC Tổ 7.', 'https://images.unsplash.com/photo-1526232761682-d26e03ac148e?auto=format&fit=crop&w=1200&q=85', '2025-12-22T00:00:00Z')
on conflict (id) do nothing;

insert into public.gallery_photos (id, album_id, image_url, caption, created_at)
values
  ('00000000-0000-4000-8000-000000000201', '00000000-0000-4000-8000-000000000101', 'https://images.unsplash.com/photo-1522778119026-d647f0596c20?auto=format&fit=crop&w=1200&q=85', 'Tập luyện hết mình', '2026-01-10T00:00:00Z'),
  ('00000000-0000-4000-8000-000000000202', '00000000-0000-4000-8000-000000000102', 'https://images.unsplash.com/photo-1521412644187-c49fa049e84d?auto=format&fit=crop&w=1200&q=85', 'Sẵn sàng vào trận', '2026-01-05T00:00:00Z'),
  ('00000000-0000-4000-8000-000000000203', '00000000-0000-4000-8000-000000000103', 'https://images.unsplash.com/photo-1526232761682-d26e03ac148e?auto=format&fit=crop&w=1200&q=85', 'Luôn sát cánh bên nhau', '2025-12-22T00:00:00Z'),
  ('00000000-0000-4000-8000-000000000204', '00000000-0000-4000-8000-000000000101', 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=1200&q=85', 'Chú trọng từng chi tiết', '2025-12-16T00:00:00Z'),
  ('00000000-0000-4000-8000-000000000205', '00000000-0000-4000-8000-000000000102', 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=1200&q=85', 'Đam mê trái bóng tròn', '2025-12-09T00:00:00Z')
on conflict (id) do nothing;
