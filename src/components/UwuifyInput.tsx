import type { ChangeEvent } from "react";

export default function UwuifyInput(props: {
  value: string;
  onChange: (value: string) => void;
  hint: string;
  maxLength?: number;
}) {
  const { value, onChange, hint, maxLength = 2000 } = props;

  function onTextareaChange(e: ChangeEvent<HTMLTextAreaElement>) {
    onChange(e.target.value);
  }

  return (
    <section className="grid gap-2">
      <div className="flex items-end justify-between gap-3">
        <h2 className="font-['Sniglet'] text-lg font-extrabold text-slate-800 sm:text-xl">Input</h2>
        <div className="font-['Comic_Neue'] text-sm font-bold text-slate-500">{hint}</div>
      </div>

      <div className="relative">
        <textarea
          value={value}
          onChange={onTextareaChange}
          placeholder="Type something normal hewe..."
          rows={6}
          maxLength={maxLength}
          className="w-full resize-none rounded-3xl border-2 border-pink-200/70 bg-rose-50/60 px-5 py-4 font-['Comic_Neue'] text-base font-bold text-slate-800 shadow-[0_14px_40px_-32px_rgba(236,72,153,0.5)] outline-none transition focus:border-pink-300 focus:ring-4 focus:ring-pink-200/70"
        />

        <div className="pointer-events-none absolute bottom-3 right-4 select-none font-['Kosugi_Maru'] text-xs text-slate-500/80">
          {value.length}/{maxLength}
        </div>
      </div>
    </section>
  );
}

