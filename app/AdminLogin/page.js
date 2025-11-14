"use client";

import React, { useState } from "react";
import { Mail, Lock, User, Eye, EyeOff } from "lucide-react";
import { motion } from "framer-motion";
import Image from "next/image";

export default function AdminAuth() {
  const [mode, setMode] = useState("signin"); 
  const [showPassword, setShowPassword] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", password: "" });

  

  return (
    <main className="min-h-screen bg-gradient-to-b from-white to-gray-50 flex items-center justify-center p-6">
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="w-full max-w-3xl bg-white/95 backdrop-blur-sm rounded-2xl shadow-2xl border border-gray-100 p-8 flex gap-8"
      >
       
        <div className="hidden md:flex flex-col items-start justify-center gap-4 w-1/2 pl-6">
          <div className="w-full">
            <h2 className="text-3xl font-extrabold text-gray-900">Admin Portal</h2>
            <p className="mt-2 text-sm text-gray-500">Secure sign in or create an account — built for humans, styled for perfection.</p>
          </div>

          <div className="mt-6 w-full p-4 rounded-xl border border-gray-100 bg-gradient-to-b from-white/60 to-gray-50">
            <div>
             <Image
  src="https://res.cloudinary.com/dtlessn0g/image/upload/v1763128536/Gemini_Generated_Image_1vajwa1vajwa1vaj_sv9knu.png"
  alt="Admin Illustration"
  width={300}
  height={200}
  className="
    mx-auto rounded-[20px]
    transition-transform duration-[1200ms] ease-out
    hover:rotate-[360deg] hover:scale-[1.08]
    hover:shadow-xl hover:shadow-purple-500/30
  "
/>

            </div>
          </div>

          <div className="mt-auto text-xs text-gray-400">Tip: Toggle between Sign In / Sign Up to see the magic ✨</div>
        </div>

     
        <div className="flex-1 w-full md:w-1/2">
          <div className="flex items-center justify-between mb-6">
            <div className="flex gap-2">
              <button
                onClick={() => setMode("signin")}
                className={`px-4 py-2 rounded-lg font-semibold text-sm ${mode === "signin" ? "bg-gray-100 text-gray-900 shadow" : "text-gray-500"}`}
                aria-pressed={mode === "signin"}
              >
                Sign in
              </button>

              <button
                onClick={() => setMode("signup")}
                className={`px-4 py-2 rounded-lg font-semibold text-sm ${mode === "signup" ? "bg-gray-100 text-gray-900 shadow" : "text-gray-500"}`}
                aria-pressed={mode === "signup"}
              >
                Sign up
              </button>
            </div>

            
          </div>

          <form  className="space-y-4 bg-white">
            {mode === "signup" && (
              <label className="block">
                <span className="text-xs text-gray-600">Full name</span>
                <div className="mt-1 relative">
                  <input
                    name="name"
                  
                    required={mode === "signup"}
                    className="w-full rounded-lg border border-gray-100 px-3 py-3 placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-200"
                    placeholder="Amit Kumar"
                  />
                  <User className="absolute right-3 top-3 w-4 h-4 text-gray-400" />
                </div>
              </label>
            )}

            <label className="block">
              <span className="text-xs text-gray-600">Email</span>
              <div className="mt-1 relative">
                <input
                  name="email"
                  type="email"
                  
                  required
                  className="w-full rounded-lg border border-gray-100 px-3 py-3 placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-200"
                  placeholder="you@company.com"
                />
                <Mail className="absolute right-3 top-3 w-4 h-4 text-gray-400" />
              </div>
            </label>

            <label className="block">
              <span className="text-xs text-gray-600">Password</span>
              <div className="mt-1 relative">
                <input
                  name="password"
                  type={showPassword ? "text" : "password"}
                 
                  required
                  className="w-full rounded-lg border border-gray-100 px-3 py-3 placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-200 pr-10"
                  placeholder="••••••••"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword((s) => !s)}
                  className="absolute right-2 top-2 p-1 rounded-md"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff className="w-4 h-4 text-gray-500" /> : <Eye className="w-4 h-4 text-gray-500" />}
                </button>
              </div>
            </label>

            <div className="flex items-center justify-between text-xs text-gray-500">
              <label className="flex items-center gap-2">
                <input type="checkbox" className="w-4 h-4" />
                <span>Remember me</span>
              </label>

              
            </div>

            <div className="pt-2">
              <button
                type="submit"
                className="w-full rounded-lg py-3 font-semibold shadow-sm bg-gradient-to-r from-gray-50 to-white border border-gray-100 hover:scale-[1.01] active:scale-100 transform transition"
              >
                {mode === "signin" ? "Sign in to Admin" : "Create Admin account"}
              </button>
            </div>

            <div className="pt-4 text-center text-xs text-gray-400">or continue with</div>

            <div className="flex gap-3 pt-3">
              <button type="button" className="flex-1 rounded-lg py-2 border border-gray-100 text-sm font-medium">
                Google
              </button>
              <button type="button" className="flex-1 rounded-lg py-2 border border-gray-100 text-sm font-medium">
                GitHub
              </button>
            </div>

            <p className="mt-4 text-center text-xs text-gray-400">
              By continuing you agree to our <a href="#" className="underline">Terms</a> and <a href="#" className="underline">Privacy</a>.
            </p>
          </form>

          <div className="mt-6 text-center text-sm text-gray-500">
            <span className="text-gray-400">Need help?</span> <button className="underline">Contact support</button>
          </div>
        </div>
      </motion.section>
    </main>
  );
}
