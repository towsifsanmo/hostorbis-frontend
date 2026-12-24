"use client";

import { useState } from "react";
import { Globe } from "./Cobe-globe";
import { useDarkMode } from "@/hooks/useDarkMode";



const markers = [
      {
    id: "dhaka",
    location: [23.8103, 90.4125] as [number, number],
    label: "Dhaka, Bangladesh",
  },
  {
    id: "newyork",
    location: [40.7128, -74.006] as [number, number],
    label: "New York, USA",
  },
  {
    id: "sf",
    location: [37.7595, -122.4367] as [number, number],
    label: "San Francisco",
  },
  {
    id: "nyc",
    location: [40.7128, -74.006] as [number, number],
    label: "New York",
  },
  {
    id: "tokyo",
    location: [35.6762, 139.6503] as [number, number],
    label: "Tokyo",
  },
  {
    id: "london",
    location: [51.5074, -0.1278] as [number, number],
    label: "London",
  },
  {
    id: "sydney",
    location: [-33.8688, 151.2093] as [number, number],
    label: "Sydney",
  },
  {
    id: "capetown",
    location: [-33.9249, 18.4241] as [number, number],
    label: "Cape Town",
  },
  {
    id: "dubai",
    location: [25.2048, 55.2708] as [number, number],
    label: "Dubai",
  },
  {
    id: "paris",
    location: [48.8566, 2.3522] as [number, number],
    label: "Paris",
  },
  {
    id: "saopaulo",
    location: [-23.5505, -46.6333] as [number, number],
    label: "São Paulo",
  },
];

const arcs = [
      {
    id: "dhaka-newyork",
    from: [23.8103, 90.4125] as [number, number],
    to: [40.7128, -74.006] as [number, number],
    label: "Bangladesh → USA",
  },
  {
    id: "sf-tokyo",
    from: [37.7595, -122.4367] as [number, number],
    to: [35.6762, 139.6503] as [number, number],
    label: "SF → Tokyo",
  },
  {
    id: "nyc-london",
    from: [40.7128, -74.006] as [number, number],
    to: [51.5074, -0.1278] as [number, number],
    label: "NYC → London",
  },
];


const lightConfig = {
  dark: 0,
  baseColor: [1, 1, 1] as [number, number, number],
  glowColor: [0.94, 0.93, 0.91] as [number, number, number],
  markerColor: [0.3, 0.45, 0.85] as [number, number, number],
  arcColor: [0.3, 0.45, 0.85] as [number, number, number],
  mapBrightness: 10,
  diffuse: 1.5,
};

const darkConfig = {
  dark: 1,
  baseColor: [0.2, 0.5, 1.0] as [number, number, number],
  glowColor: [0.12, 0.22, 0.55] as [number, number, number],
  markerColor: [0.15, 0.65, 1.0] as [number, number, number],
  arcColor: [0.35, 0.65, 1.0] as [number, number, number],
  mapBrightness: 6,
  diffuse: 1.2,
};

interface GlobeDemoProps {
  isDark?: boolean;
  className?: string;
}

export default function GlobeDemo({ isDark: isDarkProp, className = "" }: GlobeDemoProps) {
  const systemIsDark = useDarkMode();
  const isDark = isDarkProp !== undefined ? isDarkProp : systemIsDark;
  const config = isDark ? darkConfig : lightConfig;

  return (
    <div className={`relative flex w-full items-center justify-center overflow-hidden transition-colors duration-500 ${className}`}>
      <div className="w-full max-w-[300px] md:max-w-[400px] lg:max-w-[500px] xl:max-w-[550px] 2xl:max-w-[600px] aspect-square">
        <Globe
          markers={markers}
          arcs={arcs}
          markerColor={config.markerColor}
          baseColor={config.baseColor}
          arcColor={config.arcColor}
          glowColor={config.glowColor}
          dark={config.dark}
          mapBrightness={config.mapBrightness}
          diffuse={config.diffuse}
          markerSize={0.025}
          markerElevation={0.01}
        />
      </div>
    </div>
  );
}