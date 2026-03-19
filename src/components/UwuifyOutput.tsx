import type { ChangeEvent } from "react";
import CopyButton from "./CopyButton";

export default function UwuifyOutput(props: {
  value: string;
  onChange: (value: string) => void;
  onCopy: () => void;
  copyDisabled: boolean;
}) {
  const { value, onChange, onCopy, copyDisabled } = props;

  function onTextareaChange(e: ChangeEvent<HTMLTextAreaElement>) {
    onChange(e.target.value);
  }

  return (
    <section className="grid gap-2">
      <div className="flex items-end justify-between gap-3">
        <h2 className="font-['Sniglet'] text-lg font-extrabold text-slate-800 sm:text-xl">Output</h2>
        <div className="font-['Comic_Neue'] text-sm font-bold text-slate-500">Copy it and spwead the cuteness</div>
      </div>

      <div className="relative">
        <textarea
          value={value}
          readOnly
          placeholder="Your uwuified text shows up hewe…"
          rows={6}
          className="w-full resize-none rounded-3xl border-2 border-sky-200/70 bg-sky-50/60 px-5 py-4 font-['Comic_Neue'] text-base font-bold text-slate-800 shadow-[0_14px_40px_-32px_rgba(59,130,246,0.55)] outline-none transition focus:border-sky-300 focus:ring-4 focus:ring-sky-200/70"
        />

        <CopyButton disabled={copyDisabled} onCopy={onCopy} />
      </div>
    </section>
  );
}

