import { PlayerForm } from "../player-form";

export default function NewPlayerPage() {
  return <><h1>Thêm cầu thủ</h1><p className="admin-subtitle">Tạo hồ sơ cho cầu thủ đội một.</p><div className="admin-card"><PlayerForm /></div></>;
}
