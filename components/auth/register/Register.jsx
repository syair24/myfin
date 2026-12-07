import RegisterAside from "./RegisterAside";
import RegisterPanel from "./RegisterPanel";

export default function Register() {
  return (
    <main className="flex min-h-screen bg-white text-[#16302b]">
      <RegisterAside />
      <RegisterPanel />
    </main>
  );
}
