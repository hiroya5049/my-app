import Image from "next/image";
import {NextjsImage} from "../components/image"
import {Links} from "../components/links"
import Headline from "@/components/headline";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        <NextjsImage/>
        <div className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left">
          <h1 className="max-w-xs text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
            To get started now!, edit the page.tsx file.
          </h1>
          <Headline title="Index Page"/>
        </div>
        <Links/>
      </main>
    </div>
  );
}
