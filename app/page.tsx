"use client";

import { useMemo, useState } from "react";
import { NumberSearch } from "../components/NumberSearch";
import { LiveMap } from "../components/LiveMap";
import { CameraFeedGrid } from "../components/CameraFeedGrid";
import { mockProfiles } from "../data/mockProfiles";
import type { PhoneProfile } from "../types";
import { MapPinIcon, RadarIcon } from "../components/icons";

export default function HomePage() {
  const [selected, setSelected] = useState<PhoneProfile>(mockProfiles[0]);

  const stats = useMemo(
    () => [
      {
        label: "Tracked nodes",
        value: "142",
        change: "+18 syncs",
        accent: "text-sky-300"
      },
      {
        label: "Live cameras",
        value: "36",
        change: "12 public",
        accent: "text-emerald-300"
      },
      {
        label: "Alerts today",
        value: "27",
        change: "6 escalated",
        accent: "text-amber-300"
      }
    ],
    []
  );

  return (
    <main className="mx-auto flex min-h-screen max-w-6xl flex-col gap-8 px-6 py-10 lg:py-14">
      <header className="glass-card relative overflow-hidden rounded-3xl px-8 py-10">
        <div className="absolute -top-32 right-10 h-64 w-64 rounded-full bg-sky-500/20 blur-3xl" />
        <div className="absolute -bottom-24 left-10 h-64 w-64 rounded-full bg-purple-500/20 blur-3xl" />
        <div className="relative z-10 flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-xl space-y-4">
            <span className="inline-flex items-center gap-2 rounded-full border border-sky-500/40 bg-slate-900/80 px-4 py-1 text-xs font-semibold uppercase tracking-[0.32em] text-sky-300">
              <RadarIcon className="h-3.5 w-3.5" />
              OpenTrack Vision
            </span>
            <h1 className="text-4xl font-semibold text-white md:text-5xl">
              Monitor infrastructure teams with ethical, open telemetry.
            </h1>
            <p className="text-lg text-slate-300">
              Aggregate phone activity, live geospatial movement, and public cameras in a single zero-cost operations hub optimized for mobile teams.
            </p>
            <div className="flex flex-wrap gap-3 text-sm text-slate-300">
              <span className="inline-flex items-center gap-2 rounded-full bg-slate-900/80 px-4 py-2">
                <MapPinIcon className="h-4 w-4 text-sky-300" />
                Real-time geofencing
              </span>
              <span className="inline-flex items-center gap-2 rounded-full bg-slate-900/80 px-4 py-2">
                🔓
                100% open source streams
              </span>
              <span className="inline-flex items-center gap-2 rounded-full bg-slate-900/80 px-4 py-2">
                📡
                Sub-second updates
              </span>
            </div>
          </div>
          <div className="grid w-full max-w-xs gap-3 rounded-3xl border border-slate-800/60 bg-slate-950/70 p-5 text-sm text-slate-300">
            {stats.map((stat) => (
              <div key={stat.label} className="space-y-1 rounded-2xl border border-slate-800/60 bg-slate-900/60 p-4 backdrop-blur">
                <p className="text-xs uppercase tracking-widest text-slate-400">{stat.label}</p>
                <p className={`text-2xl font-semibold text-white ${stat.accent}`}>{stat.value}</p>
                <p className="text-xs text-slate-400">{stat.change}</p>
              </div>
            ))}
          </div>
        </div>
      </header>

      <div className="grid gap-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
        <NumberSearch onSelect={setSelected} />
        <LiveMap profile={selected} />
      </div>

      <div className="grid gap-8 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)]">
        <CameraFeedGrid />
        <section className="glass-card flex flex-col gap-5 rounded-3xl p-8">
          <h3 className="text-xl font-semibold text-white">Telemetry notes</h3>
          <p className="text-sm text-slate-400">
            Highlights and operational insights for{" "}
            <span className="font-semibold text-slate-200">{selected.name}</span>.
          </p>
          <ul className="space-y-3 text-sm text-slate-300">
            {selected.notes.map((note, index) => (
              <li
                key={note}
                className="flex items-start gap-3 rounded-2xl border border-slate-800/60 bg-slate-950/70 p-4"
              >
                <span className="mt-0.5 inline-flex h-6 w-6 items-center justify-center rounded-full bg-sky-500/10 text-xs font-semibold text-sky-300">
                  {index + 1}
                </span>
                <span>{note}</span>
              </li>
            ))}
          </ul>
          <div className="rounded-2xl border border-slate-800/60 bg-slate-900/70 p-5 text-xs text-slate-400">
            <p className="font-semibold text-slate-200">Ethical sourcing policy</p>
            <p className="mt-2">
              All location data and camera feeds are sourced from public, open access infrastructure
              channels. No private tracking is performed by this dashboard.
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
