import { useMemo, useState } from "react";
import { uwuify } from "./lib/uwuify";
import { lazy } from 'react';

const ClearButton = lazy(() => import("./components/ClearButton"));
const UwuifyButton = lazy(() => import("./components/UwuifyButton"));
const UwuifyInput = lazy(() => import("./components/UwuifyInput"));
const UwuifyOutput = lazy(() => import("./components/UwuifyOutput"));

export default function App() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [isUwuifying, setIsUwuifying] = useState(false);

  const canUwuify = input.trim().length > 0 && !isUwuifying;
  const hint = useMemo(
    () => (input.trim().length === 0 ? "Tip: twy a sentence with lots of L/Rs!" : "Ready when you awe~"),
    [input],
  );

  function onUwuify() {
    if (!canUwuify) return;
    setIsUwuifying(true);
    window.setTimeout(() => {
      setOutput(uwuify(input));
      setIsUwuifying(false);
    }, 180);
  }

  function onClear() {
    setInput("");
    setOutput("");
  }

  function onCopy() {
    if (!output) return;
    void navigator.clipboard.writeText(output);
  }

  return (
    <div className="min-h-dvh bg-gradient-to-br from-pink-200 via-white to-sky-200">
      <div className="mx-auto flex min-h-dvh max-w-3xl items-center px-4 py-10">
        <div className="w-full rounded-[2.25rem] border border-white/70 bg-white/70 p-6 shadow-[0_18px_60px_-28px_rgba(236,72,153,0.45)] backdrop-blur-md sm:p-10">
          <header className="text-center">
            <div className="mx-auto inline-flex items-center gap-3 rounded-full bg-white/70 px-5 py-2 shadow-[0_12px_30px_-22px_rgba(59,130,246,0.5)]">
              <span className="text-xl sm:text-2xl">🌸</span>
              <span className="font-['Kosugi_Maru'] text-sm text-slate-600 sm:text-base">(・`ω´・)</span>
              <span className="text-xl sm:text-2xl">🫧</span>
            </div>

            <h1 className="mt-5 font-['Sniglet'] text-4xl font-extrabold tracking-tight text-slate-800 sm:text-5xl">
              Uwuifier
            </h1>
            <p className="mt-2 font-['Comic_Neue'] text-base font-bold text-slate-600 sm:text-lg">
              Tuwn yow text into something soft, bouncy, and a wittle silly.
            </p>
          </header>

          <main className="mt-8 grid gap-5">
            <UwuifyInput value={input} onChange={setInput} hint={hint} maxLength={2000} />

            <section className="flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
              <UwuifyButton disabled={!canUwuify} isLoading={isUwuifying} onClick={onUwuify} />
              <ClearButton onClick={onClear} />
            </section>

            <UwuifyOutput value={output} onChange={setOutput} onCopy={onCopy} copyDisabled={!output} />
          </main>

          <footer className="mt-7 text-center font-['Comic_Neue'] text-sm font-bold text-slate-500">
            Made with fluffy vibes and pastel sparkles{" "}
            <span className="font-['Kosugi_Maru'] text-slate-600">(ᵘʷᵘ)</span>
          </footer>
        </div>
      </div>
    </div>
  );
}