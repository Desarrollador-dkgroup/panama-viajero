import type { CatalogItem } from "@/lib/catalog";
import { formatPrice } from "@/lib/money";
import type { Place } from "./place";

// Convierte un servicio del catálogo en el marcador que muestra el mapa.
export function servicePlace(item: CatalogItem, hrefSuffix = ""): Place {
  return {
    id: item.id,
    name: item.name,
    detail: item.price > 0 ? `Desde ${formatPrice(item.price)}` : "",
    href: `/servicios/${item.slug}${hrefSuffix}`,
    location: item.location,
  };
}
