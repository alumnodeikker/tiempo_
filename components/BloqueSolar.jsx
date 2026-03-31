"use client";

import { useState } from "react";

export default function BloqueSolar({ nombreBloque, eficiencia }) {
  const [kwh, setKwh] = useState(0);

  return (
    <article className="flex min-h-[220px] flex-col gap-3 rounded-2xl border border-white/10 bg-slate-900/80 p-6 shadow-xl">
      <div className="flex items-center gap-3">
        <span className="h-10 w-10 rounded-xl bg-amber-400/20 shadow-[inset_0_0_12px_rgba(251,191,36,0.7)]" />
        <h2 className="text-base font-semibold text-slate-200">{nombreBloque}</h2>
      </div>
      <p className="text-4xl font-bold text-amber-300">{kwh} kWh</p>
      <p className="text-sm text-slate-400">Eficiencia: {eficiencia}</p>
      <div className="h-1.5 rounded-full bg-white/10">
        <div className="h-1.5 w-2/3 rounded-full bg-gradient-to-r from-amber-300 to-sky-300" />
      </div>
      <button
        className="mt-auto rounded-lg bg-gradient-to-r from-amber-300 to-amber-200 px-4 py-2 text-sm font-semibold text-slate-900 transition hover:-translate-y-0.5 hover:shadow-lg"
        type="button"
        onClick={() => setKwh(kwh + 10)}
      >
        Generar Energía
      </button>
    </article>
  );
}
