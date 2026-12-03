import type { Player } from "@/types/database";

const now = "2026-01-01T00:00:00.000Z";
const portrait = (id: string, width = 900) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`;

export const demoPlayers: Player[] = [
  {
    id: "demo-01", full_name: "Mateo Alvarez", nickname: "El Rayo", slug: "mateo-alvarez", shirt_number: 9, position: "Forward",
    date_of_birth: "2001-04-18", height_cm: 182, preferred_foot: "Right",
    biography: "A fearless forward with a sharp first touch and an instinct for finding space. Mateo brings relentless energy to the front line and plays every minute for the badge.", achievements: null,
    avatar_url: portrait("photo-1521412644187-c49fa049e84d"), is_featured: true, created_at: now, updated_at: now,
  },
  {
    id: "demo-02", full_name: "Jordan Okafor", nickname: "Jo", slug: "jordan-okafor", shirt_number: 1, position: "Goalkeeper",
    date_of_birth: "1998-09-11", height_cm: 190, preferred_foot: "Right",
    biography: "Calm under pressure and vocal in the box, Jordan sets the standard from the back. A committed shot-stopper who leads by example.", achievements: null,
    avatar_url: portrait("photo-1517466787929-bc90951d0974"), is_featured: true, created_at: now, updated_at: now,
  },
  {
    id: "demo-03", full_name: "Luca Bennett", nickname: null, slug: "luca-bennett", shirt_number: 4, position: "Defender",
    date_of_birth: "2000-02-02", height_cm: 185, preferred_foot: "Left",
    biography: "An intelligent defender who reads the game early and never shies away from a challenge. Luca is a dependable presence across the back line.", achievements: null,
    avatar_url: portrait("photo-1518604666860-9ed391f76460"), is_featured: false, created_at: now, updated_at: now,
  },
  {
    id: "demo-04", full_name: "Andre Silva", nickname: "Dre", slug: "andre-silva", shirt_number: 8, position: "Midfielder",
    date_of_birth: "1999-06-26", height_cm: 178, preferred_foot: "Right",
    biography: "A composed, hard-working midfielder who connects the team. Andre's vision and tireless work rate make him the heartbeat of the side.", achievements: null,
    avatar_url: portrait("photo-1508098682722-e99c43a406b2"), is_featured: true, created_at: now, updated_at: now,
  },
  {
    id: "demo-05", full_name: "Noah Williams", nickname: null, slug: "noah-williams", shirt_number: 11, position: "Forward",
    date_of_birth: "2002-11-09", height_cm: 176, preferred_foot: "Left",
    biography: "Direct, quick and full of confidence, Noah loves taking on defenders and creating something from nothing out wide.", achievements: null,
    avatar_url: portrait("photo-1574629810360-7efbbe195018"), is_featured: false, created_at: now, updated_at: now,
  },
  {
    id: "demo-06", full_name: "Ethan Mensah", nickname: null, slug: "ethan-mensah", shirt_number: 5, position: "Defender",
    date_of_birth: "1997-12-03", height_cm: 188, preferred_foot: "Right",
    biography: "Strong in the air and measured on the ball, Ethan brings experience and composure to the heart of the defence.", achievements: null,
    avatar_url: portrait("photo-1522778119026-d647f0596c20"), is_featured: false, created_at: now, updated_at: now,
  },
  {
    id: "demo-07", full_name: "Kai Nakamura", nickname: "K", slug: "kai-nakamura", shirt_number: 10, position: "Midfielder",
    date_of_birth: "2001-08-14", height_cm: 174, preferred_foot: "Both",
    biography: "A creative spark between the lines, Kai brings close control, sharp ideas and an eye for the decisive pass.", achievements: null,
    avatar_url: portrait("photo-1431324155629-1a6deb1dec8d"), is_featured: false, created_at: now, updated_at: now,
  },
  {
    id: "demo-08", full_name: "Samuel Costa", nickname: null, slug: "samuel-costa", shirt_number: 6, position: "Midfielder",
    date_of_birth: "1999-03-20", height_cm: 181, preferred_foot: "Right",
    biography: "Disciplined and dependable, Samuel keeps the team balanced and makes the simple things count.", achievements: null,
    avatar_url: portrait("photo-1526232761682-d26e03ac148e"), is_featured: false, created_at: now, updated_at: now,
  },
];
