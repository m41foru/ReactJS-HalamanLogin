// "use client";
// import { auth } from "./firebase";
// import { IconFidgetSpinner } from "@tabler/icons-react";
// import Link from "next/link";
// import { useAuthState, useSignOut } from "react-firebase-hooks/auth";
// import { SignedIn } from "./components/signed-in";
// import { SignedOut } from "./components/signed-out";

// export default function Home() {
//   const [user, loading] = useAuthState(auth);
//   const [signOut] = useSignOut(auth);

//   return (
//     <div className="bg-black">
//       <h1>NextJS + Firebase Auth</h1>
//       {loading ? (
//         <IconFidgetSpinner className="animate-spin w-12 h-12 mx-auto" />
//       ) : (
//         <>
//           <SignedIn>
//             <div className="flex flex-col text-primary-500">
//               <h1 className="text-3xl font-bold">Signed in as</h1>
//               <p>{user?.email}</p>
//               <p>
//                 Email verified:{" "}
//                 {user?.emailVerified ? (
//                   <span className="text-green-500">Verified</span>
//                 ) : (
//                   <span className="text-red-500">Not verified</span>
//                 )}
//               </p>
//               <button onClick={signOut} className="text-red-500 font-bold">
//                 Sign out
//               </button>
//             </div>
//           </SignedIn>
//           <SignedOut>
//             <Link className="mr-4 underline" href="/sign-in">
//               Sign in
//             </Link>
//             <Link className="mr-4 underline" href="/sign-up">
//               Create account
//             </Link>
//           </SignedOut>
//         </>
//       )}
//     </div>
//   );
// }

"use client";
import { auth } from "./firebase";
// Ganti IconShieldAlert menjadi IconShieldExclamation di sini
import { IconFidgetSpinner, IconMail, IconUser, IconShieldCheck, IconShieldExclamation, IconLogout } from "@tabler/icons-react";
import Link from "next/link";
import { useAuthState, useSignOut } from "react-firebase-hooks/auth";
import { SignedIn } from "./components/signed-in";
import { SignedOut } from "./components/signed-out";

export default function Home() {
  const [user, loading] = useAuthState(auth);
  const [signOut] = useSignOut(auth);

  return (
    <div className="min-h-screen flex items-center justify-center bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-zinc-800 via-stone-900 to-black text-white p-4">
      {/* Dekorasi Background */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-500/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-500/10 blur-[120px] rounded-full" />
      </div>

      <div className="relative z-10 w-full max-w-md">
        <div className="rounded-3xl bg-zinc-900/40 backdrop-blur-xl border border-white/10 shadow-2xl overflow-hidden">
          
          <div className="p-8 pb-4 text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-tr from-indigo-500 to-purple-500 mb-6 shadow-lg shadow-indigo-500/20">
              <IconShieldCheck size={32} className="text-white" />
            </div>
            <h1 className="text-3xl font-extrabold tracking-tight">
              Halaman<span className="text-indigo-500">Login</span>
            </h1>
            {/* <p className="text-zinc-400 text-sm mt-2">Secure Authentication Portal</p> */}
          </div>

          <div className="p-8 pt-4">
            {loading ? (
              <div className="flex flex-col items-center justify-center py-10 space-y-4">
                <IconFidgetSpinner className="animate-spin w-10 h-10 text-indigo-500" />
                <p className="text-zinc-500 text-sm animate-pulse">Authenticating...</p>
              </div>
            ) : (
              <div className="animate-in fade-in zoom-in duration-300">
                <SignedIn>
                  <div className="space-y-6">
                    <div className="p-4 rounded-2xl bg-white/5 border border-white/5 flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-zinc-800 flex items-center justify-center border border-zinc-700">
                        <IconUser size={24} className="text-indigo-400" />
                      </div>
                      <div className="flex-1 overflow-hidden">
                        <p className="text-xs text-zinc-500 font-medium uppercase tracking-wider">Account</p>
                        <p className="font-medium truncate">{user?.email}</p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/5">
                      <div className="flex items-center gap-2 text-sm">
                        <IconMail size={18} className="text-zinc-400" />
                        <span className="text-zinc-300">Status</span>
                      </div>
                      {user?.emailVerified ? (
                        <span className="flex items-center gap-1.5 px-3 py-1 text-xs font-bold rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                          Verified
                        </span>
                      ) : (
                        <span className="flex items-center gap-1.5 px-3 py-1 text-xs font-bold rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/20">
                          {/* Ganti IconShieldAlert menjadi IconShieldExclamation di sini */}
                          <IconShieldExclamation size={14} />
                          Unverified
                        </span>
                      )}
                    </div>

                    <button
                      onClick={signOut}
                      className="group w-full flex items-center justify-center gap-2 py-3.5 rounded-xl bg-zinc-800 hover:bg-red-500/10 border border-zinc-700 hover:border-red-500/50 text-zinc-300 hover:text-red-400 transition-all duration-200 font-semibold"
                    >
                      <IconLogout size={18} className="group-hover:-translate-x-1 transition-transform" />
                      Sign Out
                    </button>
                  </div>
                </SignedIn>

                <SignedOut>
                  <div className="space-y-4">
                    <Link
                      href="/sign-in"
                      className="block w-full text-center py-4 rounded-xl bg-indigo-600 hover:bg-indigo-500 shadow-lg shadow-indigo-600/20 transition-all active:scale-[0.98] font-bold text-sm tracking-wide"
                    >
                      Sign In to Account
                    </Link>

                    <Link
                      href="/sign-up"
                      className="block w-full text-center py-4 rounded-xl bg-transparent border border-zinc-700 hover:bg-zinc-800 hover:border-zinc-600 transition-all font-medium text-sm text-zinc-300"
                    >
                      Create New Account
                    </Link>
                  </div>
                </SignedOut>
              </div>
            )}
          </div>
        </div>

        <p className="text-center mt-8 text-zinc-600 text-xs tracking-widest uppercase">
          &copy; 2025 Mhd. Aidil Ikhsan
        </p>
      </div>
    </div>
  );
}