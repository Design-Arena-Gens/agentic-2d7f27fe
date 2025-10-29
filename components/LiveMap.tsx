"use client";

import dynamic from "next/dynamic";
import { useEffect, useMemo, useState } from "react";
import type { LatLngExpression } from "leaflet";
import type { PhoneProfile } from "../types";
import { MapPinIcon, RadarIcon } from "./icons";

const Map = dynamic(() => import("./LiveMapClient"), { ssr: false });

interface LiveMapProps {
  profile: PhoneProfile;
}

export function LiveMap({ profile }: LiveMapProps) {
  const [currentPosition, setCurrentPosition] = useState<LatLngExpression>(
    profile.lastSeen.coordinates
  );

  useEffect(() => {
    setCurrentPosition(profile.lastSeen.coordinates);
    const trail = profile.movementTrail;
    let index = 0;
    const interval = setInterval(() => {
      if (!trail.length) {
        setCurrentPosition(profile.lastSeen.coordinates);
        return;
      }
      setCurrentPosition(trail[index % trail.length]);
      index += 1;
    }, 4000);
    return () => clearInterval(interval);
  }, [profile]);

  const mapTrail = useMemo(() => {
    const baseTrail = profile.movementTrail.length
      ? profile.movementTrail
      : [profile.lastSeen.coordinates];
    return [...baseTrail, profile.lastSeen.coordinates];
  }, [profile]);

  return (
    <section className="glass-card flex h-full flex-col rounded-3xl p-0">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800/60 px-6 py-4">
        <div>
          <p className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.32em] text-sky-400/80">
            <RadarIcon className="h-4 w-4" />
            Live location
          </p>
          <h3 className="mt-1 text-xl font-semibold text-white">
            {profile.name}
          </h3>
          <p className="text-xs text-slate-400">{profile.lastSeen.location}</p>
        </div>
        <div className="flex items-center gap-3 text-xs text-slate-400">
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/20 px-3 py-1 font-medium text-emerald-200">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            {profile.status.toUpperCase()}
          </span>
          <span className="hidden md:inline-flex items-center gap-1 rounded-full bg-slate-800/60 px-3 py-1">
            <MapPinIcon className="h-3.5 w-3.5" />
            Updated {profile.lastSeen.timestamp}
          </span>
        </div>
      </div>

      <div className="relative h-[420px] flex-1 overflow-hidden rounded-3xl">
        <Map
          center={profile.lastSeen.coordinates}
          currentPosition={currentPosition}
          trail={mapTrail}
        />
      </div>
    </section>
  );
}
