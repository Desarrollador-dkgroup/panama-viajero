import Link from "next/link";
import { PromotionsMap } from "@/components/app/map/promotions-map";
import { PromoCard } from "@/components/app/promotions/promo-card";
import { PromotionsHeader } from "@/components/app/promotions/promotions-header";
import styles from "@/components/app/promotions/promotions.module.css";
import { getServicePromotionAgenda } from "@/lib/service-promotions";

export const dynamic = "force-dynamic";

export const metadata = { title: "Promociones | Panamá Viajero" };

// Promociones vigentes y próximas. Se filtran por sitio turístico o destino, como el catálogo.
export default async function PromotionsPage({ searchParams }: {
  searchParams: Promise<{ sitio?: string; destino?: string; promo?: string }>;
}) {
  const { sitio, destino } = await searchParams;
  const promotions = await getServicePromotionAgenda();

  const visible = promotions.filter((promo) => {
    if (sitio) return promo.siteIds.includes(sitio);
    if (destino) return promo.provinceId === destino;
    return true;
  });

  const siteOptions = new Map<string, string>();
  for (const promo of promotions) {
    promo.siteIds.forEach((id, index) => siteOptions.set(id, promo.siteNames[index]));
  }

  // Un marcador por local, aunque tenga varias promociones.
  const places = [...new Map(visible.map((promo) => [promo.serviceId, {
    id: promo.serviceId,
    name: promo.serviceName,
    detail: `-${promo.discountPct}% · ${promo.title}`,
    href: `/servicios/${promo.serviceSlug}`,
    location: promo.location,
  }])).values()];

  return (
    <div className={styles.root}>
      <PromotionsHeader title="Promociones" subtitle="Encuentra tu próxima escapada" />
      <div className={styles.content}>
        {siteOptions.size > 0 && (
          <nav className={styles.sectionLabel} aria-label="Filtrar por sitio turístico">
            <Link href="/promociones">Todas</Link>
            {[...siteOptions].map(([id, name]) => (
              <Link key={id} href={`/promociones?sitio=${id}`}> · {name}</Link>
            ))}
          </nav>
        )}
        {places.length > 0 && <PromotionsMap places={places} />}
        {visible.length === 0 && (
          <p className={styles.empty}>No hay promociones vigentes para este filtro.</p>
        )}
        <div className={styles.grid}>
          {visible.map((promo) => (
            <PromoCard key={promo.id} promo={promo} />
          ))}
        </div>
      </div>
    </div>
  );
}
