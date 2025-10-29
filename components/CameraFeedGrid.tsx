"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { cameraFeeds } from "../data/cameraFeeds";
import type { CameraStatus } from "../types";
import { SatelliteIcon, VideoIcon, WifiIcon } from "./icons";

const statusColor: Record<CameraStatus, string> = {
  operational: "bg-emerald-500/20 text-emerald-200",
  standby: "bg-amber-500/20 text-amber-200",
  offline: "bg-rose-500/20 text-rose-200"
};

const statusLabel: Record<CameraStatus, string> = {
  operational: "Operational",
  standby: "Standby",
  offline: "Offline"
};

const typeLabel = {
  static: "Static",
  drone: "Drone",
  timelapse: "Timelapse"
} as const;

export function CameraFeedGrid() {
  const [filter, setFilter] = useState<CameraStatus | "all">("all");

  const filteredFeeds = useMemo(() => {
    if (filter === "all") return cameraFeeds;
    return cameraFeeds.filter((feed) => feed.status === filter);
  }, [filter]);

  return (
    <section className="glass-card flex flex-col gap-5 rounded-3xl p-8">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.32em] text-sky-400/80">
            <VideoIcon className="h-4 w-4" />
            Public builder cameras
          </p>
          <h3 className="mt-2 text-xl font-semibold text-white">Open streaming grid</h3>
          <p className="mt-1 text-sm text-slate-300">
            Tap into open source infrastructure cameras optimized for on-site visibility.
          </p>
        </div>
        <div className="flex gap-2">
          {["all", "operational", "standby"].map((status) => (
            <button
              key={status}
              type="button"
              onClick={() => setFilter(status as CameraStatus | "all")}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                filter === status
                  ? "bg-sky-500 text-slate-950 shadow-lg shadow-sky-500/30"
                  : "bg-slate-900/70 text-slate-300 hover:bg-slate-800"
              }`}
            >
              {status === "all" ? "All" : statusLabel[status as CameraStatus]}
            </button>
          ))}
        </div>
      </header>

      <div className="grid gap-5 md:grid-cols-2">
        {filteredFeeds.map((feed) => (
          <article
            key={feed.id}
            className="group overflow-hidden rounded-3xl border border-slate-800/70 bg-slate-950/70 transition shadow-lg shadow-slate-950/50 hover:border-sky-500/40 hover:shadow-sky-600/20"
          >
            <div className="relative h-48 w-full overflow-hidden">
              <Image
                src={feed.url}
                alt={feed.name}
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover transition duration-[3500ms] group-hover:scale-105"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/10 to-transparent" />
              <div className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full bg-slate-950/70 px-3 py-1 text-xs text-slate-200">
                <WifiIcon className="h-4 w-4 text-sky-300" />
                {typeLabel[feed.type]}
              </div>
              <div
                className={`absolute right-4 top-4 inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold ${statusColor[feed.status]}`}
              >
                <span className="inline-flex h-2 w-2 rounded-full bg-current" />
                {statusLabel[feed.status]}
              </div>
            </div>
            <div className="flex flex-col gap-3 p-5">
              <div>
                <h4 className="text-lg font-semibold text-white">{feed.name}</h4>
                <p className="text-sm text-slate-400">{feed.location}</p>
              </div>
              <div className="flex items-center justify-between text-xs text-slate-400">
                <div className="flex flex-wrap gap-2">
                  {feed.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-sky-500/10 px-3 py-1 text-sky-200"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
                <a
                  href={feed.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-sky-300 hover:text-sky-200"
                >
                  <SatelliteIcon className="h-4 w-4" />
                  Open stream
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
