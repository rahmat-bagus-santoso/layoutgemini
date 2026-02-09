"use client"
import { useForm } from "react-hook-form";

export default function LoginPage() {
  const { register } = useForm();

  return (
    <div className="min-h-screen bg-[#fafaf9] flex items-center justify-center px-6">
      <div className="max-w-md w-full border border-zinc-200 bg-white p-12 shadow-sm">
        <div className="text-center mb-10">
          <h1 className="font-serif italic text-4xl mb-2">Welcome Back</h1>
          <p className="text-[10px] uppercase tracking-widest text-zinc-400">Enter your credentials to access your account</p>
        </div>
        
        <form className="space-y-6">
          <div>
            <label className="block text-[10px] font-black uppercase tracking-widest mb-2">Email</label>
            <input 
              {...register("email")}
              type="email" 
              placeholder="name@domain.com"
              className="w-full border-b border-zinc-200 py-2 text-sm focus:outline-none focus:border-zinc-900 transition-colors bg-transparent"
            />
          </div>
          <div>
            <label className="block text-[10px] font-black uppercase tracking-widest mb-2">Password</label>
            <input 
              {...register("password")}
              type="password" 
              placeholder="••••••••"
              className="w-full border-b border-zinc-200 py-2 text-sm focus:outline-none focus:border-zinc-900 transition-colors bg-transparent"
            />
          </div>
          <button className="w-full bg-zinc-900 text-white py-4 text-[10px] font-black uppercase tracking-[0.3em] mt-8 hover:bg-zinc-700 transition-all">
            Sign In
          </button>
        </form>
      </div>
    </div>
  );
}