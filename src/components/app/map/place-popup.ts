import type { Location, Place } from "./place";

const PIN = `<span style="display:block;width:22px;height:22px;border-radius:50% 50% 50% 0;
  transform:rotate(-45deg);background:var(--coral);border:3px solid #fff;
  box-shadow:0 2px 6px rgba(0,0,0,.35)"></span>`;

export const PIN_ICON = {
  html: PIN,
  className: "",
  iconSize: [28, 28] as [number, number],
  iconAnchor: [14, 28] as [number, number],
  popupAnchor: [0, -28] as [number, number],
};

function directionsUrl({ latitude, longitude }: Location) {
  return `https://www.google.com/maps/dir/?api=1&destination=${latitude},${longitude}`;
}

// Los colores van en línea: la hoja de Leaflet pisa las clases de color en los enlaces.
function link(text: string, href: string, style: string) {
  const anchor = document.createElement("a");
  anchor.textContent = text;
  anchor.href = href;
  anchor.style.cssText = `display:block;margin-top:8px;padding:7px 14px;border-radius:999px;
    text-align:center;font-weight:700;${style}`;
  return anchor;
}

// La tarjeta se arma con nodos y textContent: el nombre lo escribe el local, no es HTML.
export function placePopup(place: Place & { location: Location }) {
  const card = document.createElement("div");
  card.style.minWidth = "180px";

  const name = document.createElement("strong");
  name.textContent = place.name;
  name.style.cssText = "display:block;font-size:14px;color:var(--text-strong)";

  const detail = document.createElement("span");
  detail.textContent = place.detail;
  detail.style.color = "var(--text-muted)";

  const directions = link("Cómo llegar", directionsUrl(place.location),
    "background:var(--pill);color:var(--indigo)");
  directions.target = "_blank";
  directions.rel = "noopener noreferrer";

  card.append(name, detail,
    link("Ver ficha", place.href, "background:var(--indigo);color:#fff"), directions);
  return card;
}
