import { PhoneCall } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { usePPP } from "@/context/ppp-store";
import { restaurantLocations } from "@/config/locations";

type Reason = "order_issue" | "phone_order" | "general" | "franchise" | "other";

interface CallbackSheetProps {
  trigger?: React.ReactNode;
  /** Retained for callers until a real callback service is available. */
  defaultReason?: Reason;
  defaultLocationSlug?: string;
}

/** No callback service is connected. Offer the correct location's phone, not a form. */
export function CallbackSheet({ trigger, defaultLocationSlug }: CallbackSheetProps) {
  const { t } = usePPP();
  const locations = restaurantLocations.filter(
    (l) =>
      l.lifecycleStatus === "open" && (!defaultLocationSlug || l.slug === defaultLocationSlug),
  );

  return (
    <Sheet>
      <SheetTrigger asChild>
        {trigger ?? (
          <button
            type="button"
            className="press-tap inline-flex items-center gap-2 border border-border px-4 py-2.5 font-display text-sm uppercase leading-none text-foreground hover:border-primary focus-ppp"
          >
            <PhoneCall className="h-4 w-4 text-primary" />
            {t("Callback information", "Information sur les rappels", "Información de llamadas")}
          </button>
        )}
      </SheetTrigger>
      <SheetContent side="right" className="flex w-full flex-col overflow-y-auto sm:max-w-md">
        <SheetHeader>
          <SheetTitle className="font-display text-2xl uppercase leading-none">
            {t(
              "Callback service unavailable",
              "Service de rappel indisponible",
              "Servicio de devolución de llamadas no disponible",
            )}
          </SheetTitle>
          <SheetDescription>
            {t(
              "Online callback requests are not available yet. Please call the location directly.",
              "Les demandes de rappel en ligne ne sont pas encore disponibles. Veuillez appeler l’établissement directement.",
              "Las solicitudes de devolución de llamadas aún no están disponibles. Llame directamente a la sucursal.",
            )}
          </SheetDescription>
        </SheetHeader>
        <div className="mt-6 space-y-3">
          {locations.map((location) =>
            location.phone ? (
              <div key={location.id} className="border border-border p-4">
                <p className="font-bold">{location.displayName}</p>
                <a
                  href={`tel:${location.phone.e164}`}
                  className="mt-2 inline-block text-accent underline focus-ppp"
                >
                  {location.phone.display}
                </a>
              </div>
            ) : null,
          )}
          {!locations.some((location) => location.phone) && (
            <p className="text-sm text-muted-foreground">
              {t(
                "Contact details are not available here.",
                "Les coordonnées ne sont pas disponibles ici.",
                "Los datos de contacto no están disponibles aquí.",
              )}
            </p>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
}
