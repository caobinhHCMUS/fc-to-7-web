import type { Player } from "@/types/database";

const now = "2026-01-01T00:00:00.000Z";
const portrait = (id: string, width = 900) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`;

export const demoPlayers: Player[] = [
  {
    id: "demo-01", full_name: "Mateo Alvarez", nickname: "Tia Chớp", slug: "mateo-alvarez", shirt_number: 9, position: "Forward",
    date_of_birth: "2001-04-18", height_cm: 182, preferred_foot: "Right",
    biography: "Một tiền đạo tốc độ, xử lý bóng gọn gàng và luôn biết cách chọn vị trí. Mateo mang đến nguồn năng lượng không ngơi nghỉ cho hàng công, luôn thi đấu hết mình vì màu áo.", achievements: null,
    avatar_url: portrait("photo-1521412644187-c49fa049e84d"), is_featured: true, created_at: now, updated_at: now,
  },
  {
    id: "demo-02", full_name: "Jordan Okafor", nickname: "Jo", slug: "jordan-okafor", shirt_number: 1, position: "Goalkeeper",
    date_of_birth: "1998-09-11", height_cm: 190, preferred_foot: "Right",
    biography: "Bình tĩnh trước áp lực, làm chủ khu vực cấm địa và luôn nhắc nhở đồng đội giữ cự ly. Jordan là chốt chặn đáng tin cậy, dẫn dắt đội bóng bằng sự tận tụy.", achievements: null,
    avatar_url: portrait("photo-1517466787929-bc90951d0974"), is_featured: true, created_at: now, updated_at: now,
  },
  {
    id: "demo-03", full_name: "Luca Bennett", nickname: null, slug: "luca-bennett", shirt_number: 4, position: "Defender",
    date_of_birth: "2000-02-02", height_cm: 185, preferred_foot: "Left",
    biography: "Một hậu vệ đọc tình huống nhanh, quyết liệt trong tranh chấp và luôn sẵn sàng bọc lót cho đồng đội. Luca là điểm tựa chắc chắn nơi hàng thủ.", achievements: null,
    avatar_url: portrait("photo-1518604666860-9ed391f76460"), is_featured: false, created_at: now, updated_at: now,
  },
  {
    id: "demo-04", full_name: "Andre Silva", nickname: "Dre", slug: "andre-silva", shirt_number: 8, position: "Midfielder",
    date_of_birth: "1999-06-26", height_cm: 178, preferred_foot: "Right",
    biography: "Một tiền vệ điềm tĩnh, chăm chỉ và kết nối các tuyến. Nhãn quan cùng nền tảng thể lực bền bỉ giúp Andre trở thành nhịp cầu của cả đội.", achievements: null,
    avatar_url: portrait("photo-1508098682722-e99c43a406b2"), is_featured: true, created_at: now, updated_at: now,
  },
  {
    id: "demo-05", full_name: "Noah Williams", nickname: null, slug: "noah-williams", shirt_number: 11, position: "Forward",
    date_of_birth: "2002-11-09", height_cm: 176, preferred_foot: "Left",
    biography: "Nhanh nhẹn, tự tin và thích đột phá, Noah luôn sẵn sàng đối đầu hậu vệ đối phương để tạo ra khác biệt bên hành lang cánh.", achievements: null,
    avatar_url: portrait("photo-1574629810360-7efbbe195018"), is_featured: false, created_at: now, updated_at: now,
  },
  {
    id: "demo-06", full_name: "Ethan Mensah", nickname: null, slug: "ethan-mensah", shirt_number: 5, position: "Defender",
    date_of_birth: "1997-12-03", height_cm: 188, preferred_foot: "Right",
    biography: "Không chiến tốt, xử lý bóng chắc chắn và giàu kinh nghiệm. Ethan mang đến sự điềm tĩnh cho khu vực trung tâm hàng phòng ngự.", achievements: null,
    avatar_url: portrait("photo-1522778119026-d647f0596c20"), is_featured: false, created_at: now, updated_at: now,
  },
  {
    id: "demo-07", full_name: "Kai Nakamura", nickname: "K", slug: "kai-nakamura", shirt_number: 10, position: "Midfielder",
    date_of_birth: "2001-08-14", height_cm: 174, preferred_foot: "Both",
    biography: "Nguồn sáng tạo giữa các tuyến, Kai sở hữu khả năng kiểm soát bóng khéo léo, ý tưởng nhanh và những đường chuyền mở ra cơ hội.", achievements: null,
    avatar_url: portrait("photo-1431324155629-1a6deb1dec8d"), is_featured: false, created_at: now, updated_at: now,
  },
  {
    id: "demo-08", full_name: "Samuel Costa", nickname: null, slug: "samuel-costa", shirt_number: 6, position: "Midfielder",
    date_of_birth: "1999-03-20", height_cm: 181, preferred_foot: "Right",
    biography: "Kỷ luật, đáng tin cậy và luôn biết cách giữ cân bằng cho đội hình. Samuel làm tốt những điều cơ bản để cả đội vận hành trơn tru.", achievements: null,
    avatar_url: portrait("photo-1526232761682-d26e03ac148e"), is_featured: false, created_at: now, updated_at: now,
  },
];
