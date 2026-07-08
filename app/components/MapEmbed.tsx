"use client";

import React from "react";
import { MapPin } from "lucide-react";

export function MapEmbed() {
  return (
    <div className="w-full overflow-hidden rounded-3xl border border-white/10 bg-gc-forest-800 shadow-xl">
      <div className="flex items-center gap-2 border-b border-white/10 bg-gc-forest-900 px-5 py-3">
        <MapPin className="h-4 w-4 text-gc-champagne-400" />
        <span className="text-sm font-medium text-gc-cream-100">
          The Garden Cafe — Парк Ахмади Дониш, Душанбе
        </span>
      </div>
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-gc-forest-800 sm:aspect-[21/9]">
        <iframe
          src="https://maps.google.com/maps?q=The+Garden+Cafe,Ahmadi+Donish+Park,Dushanbe,Tajikistan&t=&z=16&ie=UTF8&iwloc=B&output=embed"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="The Garden Cafe location"
          className="absolute inset-0 h-full w-full grayscale-[20%] hover:grayscale-0"
        />
      </div>
    </div>
  );
}
