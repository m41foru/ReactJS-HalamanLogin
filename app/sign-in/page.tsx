
"use client";
import { auth } from "../firebase";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useSignInWithEmailAndPassword } from "react-firebase-hooks/auth";
import { 
  IconMail, 
  IconLock, 
  IconLoader2, 
  IconArrowLeft, 
  IconShieldLock 
} from "@tabler/icons-react";
import Link from "next/link";

export default function SignInPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  
  const [signInWithEmailAndPassword, user, loading, error] = 
    useSignInWithEmailAndPassword(auth);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const result = await signInWithEmailAndPassword(email, password);
    if (result) {
      router.push("/");
    }
  };

  return (
    <div className="h-screen w-full flex items-center justify-center bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-zinc-800 via-stone-900 to-black text-white p-4 overflow-hidden relative">
      
      {/* Dekorasi Background agar konsisten */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-500/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-500/10 blur-[120px] rounded-full" />
      </div>

      <div className="relative z-10 w-full max-w-md animate-in fade-in zoom-in duration-500">
        {/* Tombol Kembali */}
        <Link 
          href="/" 
          className="inline-flex items-center gap-2 text-zinc-500 hover:text-white mb-6 transition-colors group text-sm font-medium"
        >
          <IconArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
          Kembali
        </Link>

        <div className="rounded-3xl bg-zinc-900/40 backdrop-blur-xl border border-white/10 shadow-2xl overflow-hidden">
          <div className="p-8">
            {/* Header Form */}
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-zinc-800 border border-white/10 mb-4 shadow-xl">
                <IconShieldLock size={28} className="text-indigo-500" />
              </div>
              <h1 className="text-2xl font-bold">Selamat Datang</h1>
              <p className="text-zinc-400 text-sm mt-1">Masuk ke akun Anda</p>
            </div>

            <form onSubmit={onSubmit} className="space-y-4">
              {/* Input Email */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest ml-1">Email</label>
                <div className="relative group">
                  <IconMail className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500 group-focus-within:text-indigo-500 transition-colors" size={20} />
                  <input
                    type="email"
                    required
                    onChange={(e) => setEmail(e.target.value)}
                    value={email}
                    placeholder="nama@email.com"
                    className="w-full bg-zinc-950/50 border border-white/5 rounded-xl py-3.5 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all placeholder:text-zinc-600"
                  />
                </div>
              </div>

              {/* Input Password */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest ml-1">Password</label>
                <div className="relative group">
                  <IconLock className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500 group-focus-within:text-indigo-500 transition-colors" size={20} />
                  <input
                    type="password"
                    required
                    onChange={(e) => setPassword(e.target.value)}
                    value={password}
                    placeholder="••••••••"
                    className="w-full bg-zinc-950/50 border border-white/5 rounded-xl py-3.5 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all placeholder:text-zinc-600"
                  />
                </div>
              </div>

              {/* Error Message */}
              {error && (
                <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-xs text-center animate-shake">
                  Email atau Password salah. Silakan coba lagi.
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full flex items-center justify-center gap-2 py-4 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-indigo-600/20 transition-all active:scale-[0.98] font-bold text-sm mt-6"
              >
                {loading ? (
                  <IconLoader2 className="animate-spin" size={20} />
                ) : (
                  "Masuk Sekarang"
                )}
              </button>
            </form>

            <p className="text-center mt-8 text-sm text-zinc-500">
              Belum punya akun?{" "}
              <Link href="/sign-up" className="text-indigo-400 hover:text-indigo-300 font-semibold underline-offset-4 hover:underline">
                Daftar Gratis
              </Link>
            </p>
          </div>
        </div>

        {/* Footer Credit */}
        <p className="text-center mt-8 text-zinc-600 text-[10px] tracking-[0.2em] uppercase">
          &copy; 2025 Mhd. Aidil Ikhsan
        </p>
      </div>
    </div>
  );
}