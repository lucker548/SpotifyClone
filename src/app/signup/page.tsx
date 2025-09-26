"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { signUpUser } from "../../../lib/auth/signUpUser";
import { useRouter } from "next/navigation";

export default function Page() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSignup = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!name.trim() || !email.trim() || !password.trim()) {
      setMessage("All fields are required");
      return;
    }

    try {
      setLoading(true);
      setMessage(null);

      const result = await signUpUser(name, email, password);

      if (result?.error) {
        setMessage(result.error);
      } else {
        setMessage("Signup successful");
        router.push("/"); // можно сразу без setTimeout
      }
    } catch (err) {
      setMessage("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="h-screen flex justify-center items-center w-full bg-background">
      <div className="bg-background flex flex-col items-center px-6 lg:px-12 py-6 rounded-md max-w-[400px] w-[90%]">
        <Image
          src="/logo.png"
          alt="Spotify logo"
          width={44}
          height={44}
          className="h-11 w-11"
        />
        <h2 className="text-2xl font-bold text-white my-2 mb-8 text-center">
          Sign up to Spotify
        </h2>

        {/* Сообщение об ошибке/успехе */}
        {message && (
          <p
            className={`w-full mb-4 text-sm ${
              message === "Signup successful" ? "text-green-500" : "text-red-500"
            }`}
          >
            {message}
          </p>
        )}

        <form onSubmit={handleSignup} className="w-full">
          <input
            type="text"
            placeholder="Your Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className="
              outline-none
              border
              border-neutral-600
              p-2 w-full rounded-md
              text-primary-text
              placeholder-neutral-600
              mb-6
              focus:text-secondary-text
            "
          />

          <input
            type="email"
            placeholder="Your Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="
              outline-none
              border
              border-neutral-600
              p-2 w-full rounded-md
              text-primary-text
              placeholder-neutral-600
              mb-6
              focus:text-secondary-text
            "
          />

          <input
            type="password"
            placeholder="Your Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="
              outline-none
              border
              border-neutral-600
              p-2 w-full rounded-md
              text-primary-text
              placeholder-neutral-600
              mb-6
              focus:text-secondary-text
            "
          />

          <button
            type="submit"
            disabled={loading}
            className="bg-primary py-3 rounded-full w-full font-bold cursor-pointer disabled:opacity-60"
          >
            {loading ? "Please wait..." : "Continue"}
          </button>

          <div className="text-secondary-text text-center my-6">
            <span>Already have an account</span>
            <Link
              href="/login"
              className="ml-2 text-white underline hover:text-primary"
            >
              Sign in now
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}
