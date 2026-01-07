"use client";

import React, { useState, useEffect } from "react";
import { Eye, EyeOff } from "lucide-react";
import { motion } from "framer-motion";
import Image from "next/image";
import axios from "axios";
import { signIn, useSession } from "next-auth/react";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";

export default function AdminAuth() {

  const { data: session, status } = useSession();
  const router = useRouter();


  const [mode, setMode] = useState("signin");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);


  const [fullname, setfullname] = useState("");
  const [email, setemail] = useState("");
  const [password, setpassword] = useState("");
  const [role, setrole] = useState("user");


  useEffect(() => {
    if (status === "authenticated") {
      if (session?.user?.role === "admin") {
        router.replace("/Admindashboard");
      } else {
        router.replace("/Userdashboard");
      }
    }
  }, [status, session, router]);


  if (status === "loading") {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Checking authentication...
      </div>
    );
  }

  if (status === "authenticated") {
    return null;
  }


  const handlesubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const toastId = toast.loading(
      mode === "signup" ? "Creating account..." : "Signing in..."
    );

    try {
      
      if (mode === "signup") {
        await axios.post("/api/Register", {
          name: fullname,
          email,
          password,
          role,
        });

        toast.success("Account created 🎉", { id: toastId });

        setfullname("");
        setemail("");
        setpassword("");
        setrole("user");

        setTimeout(() => setMode("signin"), 600);
      }

      
      else {
        const res = await signIn("credentials", {
          email,
          password,
          redirect: false,
        });

        if (res?.ok) {
          toast.success("Login successful ✅", { id: toastId });
         
        } else {
          toast.error("Invalid credentials ❌", { id: toastId });
        }
      }
    } catch (error) {
      console.error(error);
      toast.error("Something went wrong 🚨", { id: toastId });
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
      <motion.section
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-3xl bg-white shadow-xl rounded-xl p-8 flex gap-8"
      >
      
        <div className="hidden md:flex flex-col w-1/2 gap-4">
          <h2 className="text-3xl font-bold">Blog Portal</h2>
          <p className="text-gray-500">Sign in or create an account</p>
          <Image
            src="https://res.cloudinary.com/dtlessn0g/image/upload/v1763128536/Gemini_Generated_Image_1vajwa1vajwa1vaj_sv9knu.png"
            alt="Auth"
            width={280}
            height={200}
          />
        </div>

        <div className="flex-1">
        
          <div className="flex gap-4 mb-6">
            <button
              onClick={() => setMode("signin")}
              className={mode === "signin" ? "font-bold" : "text-gray-400"}
            >
              Sign in
            </button>
            <button
              onClick={() => setMode("signup")}
              className={mode === "signup" ? "font-bold" : "text-gray-400"}
            >
              Sign up
            </button>
          </div>

        
          <form onSubmit={handlesubmit} className="space-y-4">
            {mode === "signup" && (
              <input
                placeholder="Full name"
                value={fullname}
                onChange={(e) => setfullname(e.target.value)}
                required
                className="w-full border p-3 rounded"
              />
            )}

            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setemail(e.target.value)}
              required
              className="w-full border p-3 rounded"
            />

            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                value={password}
                onChange={(e) => setpassword(e.target.value)}
                required
                className="w-full border p-3 rounded pr-10"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-3"
              >
                {showPassword ? <EyeOff /> : <Eye />}
              </button>
            </div>

            {mode === "signup" && (
              <select
                value={role}
                onChange={(e) => setrole(e.target.value)}
                className="w-full border p-3 rounded"
              >
                <option value="user">User</option>
                <option value="admin">Admin</option>
              </select>
            )}

            <button
              disabled={loading}
              className="w-full bg-black text-white py-3 rounded disabled:opacity-60"
            >
              {loading
                ? "Please wait..."
                : mode === "signin"
                ? "Sign in"
                : "Create account"}
            </button>
          </form>
        </div>
      </motion.section>
    </main>
  );
}
