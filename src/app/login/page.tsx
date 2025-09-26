"use client"


import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { signUpUser } from "../../../lib/auth/signUpUser";
import { useRouter } from "next/navigation";

export default function Page() {
const router=useRouter();
    const [name,setName]=useState('');
    const [email,setEmail]=useState('');
    const [password,setPassword]=useState('');
    const [message,setMessage]=useState('');

    const handleSignup=async(e:React.FormEvent)=>{
        e.preventDefault();
        if(!name.trim() || !email.trim() || password.trim()){
setMessage("All fields are required");
return;
        }

        const result=await signUpUser(name,email,password);
        if(result?.error){
            setMessage(result.error);
        }
        else{
            setMessage("Signup successful")
            setTimeout(() => {
                router.push("/");
            }, 3000);
        }
    }
  return (
    <div className="h-screen flex justify-center items-center w-full bg:hover">
      <div className="bg-background flex  flex-col items-center px-6 lg:px-12 py-6 rounded-md max-w-[400px] w-[90%]">
        <Image
          src="/logo.png"
          alt="logo"
          width={500}
          height={500}
          className="h-11 w-11"
        ></Image>
        <h2 className="text-2xl font-bold text-white my-2 mb-8 text-center">
          {" "}
          Log in to Spotify
        </h2>
        <form onSubmit={handleSignup}>
            {message && <p className="bg-primary font-semibold text-center mb-4 py-1">This is a message</p>}
           
            <input
          value={name}  onChange={(e)=>setName(e.target.value)}
            type="text"
            placeholder="Your name"
            className="
    outline-none
    border-1 border-neutral-600
    p-2 w-full rounded-md
    text-primary-text
    placeholder-neutral-600
    mb-6
    focus:text-secondary-text
  "
          />
          <input
          value={email}
          onChange={(e)=>setEmail(e.target.value)}
            type="text"
            placeholder="Your Email"
            className="
    outline-none
    border-1 border-neutral-600
    p-2 w-full rounded-md
    text-primary-text
    placeholder-neutral-600
    mb-6
    focus:text-secondary-text
  "
          />
          <input
          onChange={(e)=>setPassword(e.target.value)}
          value={password}
            type="text"
            placeholder="Your Password"
            className="
    outline-none
    border-1 border-neutral-600
    p-2 w-full rounded-md
    text-primary-text
    placeholder-neutral-600
    mb-6
    focus:text-secondary-text
  "
          />

          <button className="bg-primary py-3 rounded-full w-full font-bold cursor-pointer">
            {" "}
            Continue
          </button>
          <div className="text-secondary-text text-center my-6">
            <span>Dont have an account</span>
            <Link href="signup" className="ml-2 text-white underline hover:text-primary">Sign up now</Link>
          </div>
        </form>
      </div>
    </div>
  );
}
