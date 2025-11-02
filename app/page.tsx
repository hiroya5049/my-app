'use client';
import {NextjsImage} from "../components/image"
import {Main} from "../components/main"

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        <NextjsImage/>
        
        <Main title="To get started now!, edit the page.tsx file." />
      </main>
    </div>
  );
}
