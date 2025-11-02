'use client';
import {Links} from "../components/links"
import {Headline} from "@/components/headline";

export function Main(props:any) {
  return (
    <main>
        <div className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left">
            <h1 className="max-w-xs text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
            {props.title}
            </h1>
            <Headline page={props.page} 
                        onClick={() => alert("クリック!")} >
                <code>foo</code>
            </Headline>
        </div>
        <Links/>
    </main>
  );
}
