import { PlayerForm } from "../player-form";

export default function NewPlayerPage() {
  return <><h1>Add a player</h1><p className="admin-subtitle">Create a first team player profile.</p><div className="admin-card"><PlayerForm /></div></>;
}
