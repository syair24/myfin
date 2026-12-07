import LoginAside from "./LoginAside";
import LoginPanel from "./LoginPanel";

export default function Login() {
  return (
    <main className="flex min-h-screen bg-white text-[#16302b]">
      <LoginAside />
      <LoginPanel />
    </main>
  );
}
