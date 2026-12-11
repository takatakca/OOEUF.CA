import { BadgePercent, MapPin, ShoppingBag, User, Utensils } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { canOrder, type RestaurantLocation } from "@/config/locations";
import { usePPP, useSelectedRestaurantLocation } from "@/context/ppp-store";

/** Direct ordering is only available for a store with a published menu. */
export function MobileOrderBar({ pageLocation }: { pageLocation?: RestaurantLocation }) {
  const selected = useSelectedRestaurantLocation();
  const orderable = canOrder(pageLocation ?? selected);
  const { mode, t } = usePPP();

  const tabs = [
    { to: "/menu", label: t("Menu", "Menu", "Menú"), icon: Utensils },
    { to: "/offers", label: t("Offers", "Offres", "Ofertas"), icon: BadgePercent },
    { to: "/account", label: t("Account", "Compte", "Cuenta"), icon: User },
  ] as const;

  return (
    <nav
      aria-label={t("Primary", "Principal", "Principal")}
      className="fixed inset-x-0 bottom-0 z-[55] border-t border-border bg-background/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-xl lg:hidden"
    >
      <div className="flex items-stretch">
        <Link
          to={orderable ? "/order" : "/locations"}
          className="press-tap flex min-h-11 min-w-[8.5rem] flex-col items-center justify-center gap-0.5 bg-primary px-4 py-2 text-primary-foreground focus-ppp"
        >
          {orderable ? <ShoppingBag className="h-4 w-4" /> : <MapPin className="h-4 w-4" />}
          <span className="font-display text-base uppercase leading-none">
            {!orderable
              ? t("Locations", "Emplacements", "Sucursales")
              : mode === "pickup"
                ? t("Order pickup", "Cueillette", "Para recoger")
                : t("Order delivery", "Livraison", "A domicilio")}
          </span>
        </Link>
        {tabs.map((tab) => (
          <Link
            key={tab.to}
            to={tab.to}
            activeProps={{ className: "text-foreground" }}
            className="flex min-h-11 flex-1 flex-col items-center justify-center gap-0.5 py-2 text-[0.6rem] font-bold uppercase tracking-widest text-muted-foreground focus-ppp"
          >
            <tab.icon className="h-4 w-4" />
            {tab.label}
          </Link>
        ))}
      </div>
    </nav>
  );
}
