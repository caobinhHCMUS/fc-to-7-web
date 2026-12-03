import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import type { Position, PreferredFoot } from "@/types/database";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function slugify(value: string) {
  return value
    .replace(/[đĐ]/g, "d")
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function formatDate(value: string | null) {
  if (!value) return "—";
  return new Intl.DateTimeFormat("vi-VN", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" })
    .format(new Date(`${value.slice(0, 10)}T00:00:00Z`));
}

const positionLabels: Record<Position, string> = {
  Goalkeeper: "Thủ môn",
  Defender: "Hậu vệ",
  Midfielder: "Tiền vệ",
  Forward: "Tiền đạo",
};

const preferredFootLabels: Record<PreferredFoot, string> = {
  Right: "Chân phải",
  Left: "Chân trái",
  Both: "Hai chân",
};

export function positionLabel(position: Position) {
  return positionLabels[position];
}

export function preferredFootLabel(foot: PreferredFoot) {
  return preferredFootLabels[foot];
}
