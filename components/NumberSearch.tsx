"use client";

import { useMemo, useState } from "react";
import { PhoneIcon, SearchIcon, SparklesIcon } from "./icons";
import { mockProfiles } from "../data/mockProfiles";
import type { PhoneProfile } from "../types";

export function NumberSearch({
  onSelect
}: {
  onSelect: (profile: PhoneProfile) => void;
}) {
  const [query, setQuery] = useState("");

  const matches = useMemo(() => {
    if (!query.trim()) {
      return mockProfiles.slice(0, 5);
    }
    const lowered = query.toLowerCase();
    return mockProfiles.filter(
      (profile) =>
        profile.number.replace(/\s|-/g, "").includes(lowered.replace(/\s|-/g, "")) ||
        profile.name.toLowerCase().includes(lowered) ||
        profile.aliases.some((alias) => alias.toLowerCase().includes(lowered))
    );
  }, [query]);

  return (
    <section className="glass-card flex flex-col gap-6 rounded-3xl p-8">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.32em] text-sky-400/80">
            <SparklesIcon className="h-3.5 w-3.5" />
            Live intelligence
          </p>
          <h2 className="mt-2 text-2xl font-semibold text-white">
            Number activity tracker
          </h2>
          <p className="mt-1 text-sm text-slate-300">
            Search any number or identity to view movement insights and recent events.
          </p>
        </div>
        <div className="hidden shrink-0 rounded-full border border-sky-500/30 bg-sky-500/10 px-4 py-1.5 text-xs font-semibold text-sky-200 md:block">
          Powered by open telemetry
        </div>
      </div>

      <label className="relative flex items-center">
        <SearchIcon className="pointer-events-none absolute left-4 h-5 w-5 text-slate-400" />
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Enter phone, radio ID, or alias"
          className="w-full rounded-2xl border border-slate-600/40 bg-slate-900/80 py-4 pl-12 pr-4 text-base text-slate-100 shadow-lg shadow-slate-950/60 transition focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-500/50"
        />
      </label>

      <div className="grid gap-3">
        {matches.length === 0 && (
          <div className="rounded-2xl border border-slate-700/50 bg-slate-950/70 px-5 py-6 text-center">
            <p className="text-sm font-medium text-slate-200">No telemetry yet</p>
            <p className="mt-2 text-xs text-slate-400">
              Try adjusting the query or check back later as new open data streams sync.
            </p>
          </div>
        )}

        {matches.map((profile) => (
          <button
            key={profile.id}
            type="button"
            onClick={() => onSelect(profile)}
            className="group flex w-full items-center justify-between gap-4 rounded-2xl border border-transparent bg-slate-950/70 px-5 py-4 text-left transition hover:border-sky-500/40 hover:bg-slate-900/80"
          >
            <div className="flex items-center gap-4">
              <div className="relative flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-500/20 text-sky-200">
                <PhoneIcon className="h-5 w-5" />
                <span className="absolute -right-1.5 -top-1.5 inline-flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500 text-[10px] font-bold text-emerald-50">
                  {profile.activityScore}
                </span>
              </div>
              <div>
                <p className="text-sm font-semibold text-white">{profile.name}</p>
                <p className="text-xs text-slate-400">{profile.number}</p>
                <p className="mt-1 text-xs text-slate-400">
                  {profile.lastSeen.location} · {profile.lastSeen.timestamp}
                </p>
              </div>
            </div>
            <div className="text-right text-xs text-slate-400 transition group-hover:text-sky-300">
              {profile.tags.slice(0, 2).map((tag) => (
                <span key={tag} className="ml-1 inline-flex rounded-full bg-sky-500/10 px-2 py-0.5 text-sky-200">
                  {tag}
                </span>
              ))}
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}
