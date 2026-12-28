"use client";

import "leaflet/dist/leaflet.css";
import type { LayerGroup, Map as LeafletMap } from "leaflet";
import { useEffect, useRef, useState } from "react";
import type { Location, Place } from "./place";
import { PIN_ICON, placePopup } from "./place-popup";

const PANAMA_CENTER: [number, number] = [8.55, -80.1];

type Props = { places: Place[]; className?: string };

// Mapa con un marcador por lugar. Se reencuadra cuando cambian los filtros.
export function PlacesMap({ places, className }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<LeafletMap | null>(null);
  const layerRef = useRef<LayerGroup | null>(null);
  const [ready, setReady] = useState(false);
  const located = places.filter(
    (place): place is Place & { location: Location } => place.location !== null);
  const missing = places.length - located.length;

  useEffect(() => {
    let cancelled = false;
    import("leaflet").then((L) => {
      if (cancelled || !containerRef.current) return;
      const map = L.map(containerRef.current).setView(PANAMA_CENTER, 7);
      L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 19,
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
      }).addTo(map);
      // Fondo más suave para que resalten los marcadores de la marca.
      map.getPane("tilePane")!.style.filter = "saturate(0.65) brightness(1.04)";
      layerRef.current = L.layerGroup().addTo(map);
      mapRef.current = map;
      setReady(true);
    });
    return () => {
      cancelled = true;
      mapRef.current?.remove();
      mapRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (!ready) return;
    import("leaflet").then((L) => {
      const map = mapRef.current;
      const layer = layerRef.current;
      if (!map || !layer) return;
      layer.clearLayers();
      const points: [number, number][] = [];
      for (const place of places) {
        if (!place.location) continue;
        const point: [number, number] = [place.location.latitude, place.location.longitude];
        points.push(point);
        L.marker(point, { icon: L.divIcon(PIN_ICON), title: place.name })
          .bindPopup(placePopup({ ...place, location: place.location }))
          .addTo(layer);
      }
      if (points.length) map.fitBounds(points, { padding: [32, 32], maxZoom: 15 });
      else map.setView(PANAMA_CENTER, 7);
    });
  }, [places, ready]);

  return (
    <div className={`isolate ${className ?? ""}`}>
      <div className="relative h-full overflow-hidden rounded-[18px] border border-[var(--line)]">
        <div ref={containerRef} className="h-full bg-[var(--pill)]" />
        {missing > 0 && (
          <p
            role="status"
            className="absolute bottom-6 left-2 z-[1000] rounded-full bg-[var(--surface)] px-3
              py-1.5 text-xs font-semibold text-[var(--text-muted)] shadow"
          >
            {missing} {missing === 1 ? "lugar" : "lugares"} sin ubicación
          </p>
        )}
      </div>
    </div>
  );
}
