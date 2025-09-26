import React from "react";
import Image from "next/image";
import Link from "next/link";
export default function Page() {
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
          Sign up to Spotify
        </h2>
        <form>
          <input
            type="text"
            placeholder="Title"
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
            type="text"
            placeholder="Artist"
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
          <label htmlFor="audio" className="block py-2 text-secondary-text">Audio</label>
          <input
            id="audio"
            type="file"
            placeholder="Artist"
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
          <label htmlFor="cover" className="block py-2 text-secondary-text"> Cover image</label>
          <input
            type="file"
            placeholder="Artist"
            className="
    outline-none
    border-1 border-neutral-600
    p-2 w-full rounded-md
    text-primary-text
    placeholder-neutral-600
    mb-6
    focus:text-secondary-text
  " />

          <button className="bg-primary py-3 rounded-full w-full font-bold cursor-pointer">
            {" "}
            Add
          </button>
          <div className="text-secondary-text text-center my-6">
            <span>Already have an account</span>
            <Link
              href="login"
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
