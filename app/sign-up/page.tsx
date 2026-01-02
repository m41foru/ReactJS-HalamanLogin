// "use client";
// import { auth } from "../firebase";
// import { IconFidgetSpinner } from "@tabler/icons-react";
// import { useRouter } from "next/navigation";
// import { useState } from "react";
// import {
//   useCreateUserWithEmailAndPassword,
//   useSendEmailVerification,
// } from "react-firebase-hooks/auth";

// export default function Page() {
//   const router = useRouter();
//   const [createUser] = useCreateUserWithEmailAndPassword(auth);
//   const [sendEmailVerification] = useSendEmailVerification(auth);

//   const [loading, setLoading] = useState(false);
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");

//   const onSubmit = async () => {
//     await createUser(email, password);
//     await sendEmailVerification();
//     router.push("/");
//   };

//   return (
//     <div className="flex justify-center items-center flex-col">
//       <h1>Create account</h1>
//       {loading ? (
//         <IconFidgetSpinner className="animate-spin w-8 h-8" />
//       ) : (
//         <>
//           <input
//             type="text"
//             onChange={(e) => setEmail(e.target.value)}
//             value={email}
//             placeholder="Email"
//             className="text-xl px-4 py-2 rounded-md border border-gray-300 mb-4"
//           />
//           <input
//             type="password"
//             onChange={(e) => setPassword(e.target.value)}
//             value={password}
//             placeholder="Password"
//             className="text-xl px-4 py-2 rounded-md border border-gray-300 mb-4"
//           />
//           <button
//             className="bg-yellow-500 text-black px-4 py-2 rounded-md font-bold"
//             onClick={onSubmit}
//           >
//             SIGN UP
//           </button>
//         </>
//       )}
//     </div>
//   );
// }

"use client";
import { auth } from "../firebase";
import { useRouter } from "next/navigation";
import { useState } from "react";
import {
  useCreateUserWithEmailAndPassword,
  useSendEmailVerification,
} from "react-firebase-hooks/auth";
import { 
  IconMail, 
  IconLock, 
  IconLoader2, 
  IconArrowLeft, 
  IconUserPlus,
  IconShieldCheck
} from "@tabler/icons-react";
import Link from "next/link";

export default function SignUpPage() {
  const router = useRouter();
  const [createUser, user, loadingAuth, error] = useCreateUserWithEmailAndPassword(auth);
  const [sendEmailVerification] = useSendEmailVerification(auth);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const result = await createUser(email, password);
    if (result) {
      await sendEmailVerification();
      router.push("/");
    }
  };

  return (
    <div className="h-screen w-full flex items-center justify-center bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-zinc-800 via-stone-900 to-black text-white p-4 overflow-hidden relative">
      
      {/* Dekorasi Background - Identik dengan halaman lain */}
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
          Kembali ke Beranda
        </Link>

        <div className="rounded-3xl bg-zinc-900/40 backdrop-blur-xl border border-white/10 shadow-2xl overflow-hidden">
          <div className="p-8">
            {/* Header Form */}
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-tr from-indigo-600 to-purple-600 mb-4 shadow-xl shadow-indigo-500/20">
                <IconUserPlus size={28} className="text-white" />
              </div>
              <h1 className="text-2xl font-bold">Buat Akun Baru</h1>
              <p className="text-zinc-400 text-sm mt-1">Mulai pengalaman aman Anda hari ini</p>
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
                    placeholder="Minimal 6 karakter"
                    className="w-full bg-zinc-950/50 border border-white/5 rounded-xl py-3.5 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all placeholder:text-zinc-600"
                  />
                </div>
              </div>

              {/* Error Message */}
              {error && (
                <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-[11px] text-center">
                  Gagal membuat akun: {error.message.includes("email-already-in-use") ? "Email sudah terdaftar" : "Pastikan data benar"}
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loadingAuth}
                className="w-full flex items-center justify-center gap-2 py-4 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-indigo-600/20 transition-all active:scale-[0.98] font-bold text-sm mt-6"
              >
                {loadingAuth ? (
                  <IconLoader2 className="animate-spin" size={20} />
                ) : (
                  <>
                    <IconShieldCheck size={20} />
                    Daftar Sekarang
                  </>
                )}
              </button>
            </form>

            <p className="text-center mt-8 text-sm text-zinc-500">
              Sudah punya akun?{" "}
              <Link href="/sign-in" className="text-indigo-400 hover:text-indigo-300 font-semibold underline-offset-4 hover:underline">
                Masuk di sini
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