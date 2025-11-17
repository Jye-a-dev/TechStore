import LoginForm from "@/components/pages/auth/loginForm";

export default function LoginPage() {
  return (
    <main className="container mx-auto px-4 py-12 flex items-center justify-center min-h-screen bg-gradient-to-br from-indigo-400 via-blue-300 to-cyan-200">
      <div className="w-full max-w-md">
        <LoginForm />
      </div>
    </main>
  );
}
