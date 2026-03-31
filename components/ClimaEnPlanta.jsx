"use client";

import { useEffect, useState } from "react";
import BloqueSolar from "@/components/BloqueSolar";

const CLIMA_INICIAL = {
  temp: 0,
  descripcion: "cargando...",
};

export default function ClimaEnPlanta() {
  const [clima, setClima] = useState(CLIMA_INICIAL);

  useEffect(() => {
    const API_KEY = "5adc3c574dade8c0f8b3d097bd79c3c2";
    const lat = 42.85;
    const lon = -2.67;
    const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric&lang=es`;

    async function cargarClima() {
      const respuesta = await fetch(url);
      const data = await respuesta.json();
      setClima({
        temp: data.main.temp,
        descripcion: data.weather[0].description,
      });
    }

    cargarClima();
  }, []);

  return (
    <section className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-950 to-black text-slate-100 px-6 py-12">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-7">
        <header className="flex flex-wrap items-center justify-between gap-6">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-slate-400">
              Panel de Control
            </p>
            <h1 className="mt-2 text-4xl font-bold">
              Panel de Control Vitoria-Sun
            </h1>
            <p className="mt-2 text-slate-400">
              Vitoria · {Math.round(clima.temp)}°C · {clima.descripcion}
            </p>
          </div>
        </header>

        <div className="grid gap-5 md:grid-cols-3">
          <BloqueSolar nombreBloque="Sector Norte" eficiencia="95%" />
          <BloqueSolar nombreBloque="Sector Sur" eficiencia="93%" />
          <BloqueSolar nombreBloque="Sector Oeste" eficiencia="90%" />
        </div>
      </div>
    </section>
  );
}
