import { MapPin, Trash2 } from "lucide-react";
import { usePPP, type SavedAddress } from "@/context/ppp-store";

/** Legacy browser-local addresses remain manageable without a customer account. */
export function LocalSavedAddresses({ onSelect }: { onSelect?: (address: SavedAddress) => void }) {
  const { t, savedAddresses, removeSavedAddress } = usePPP();

  if (savedAddresses.length === 0) return null;

  return (
    <details className="border border-border bg-card p-4">
      <summary className="cursor-pointer font-bold focus-ppp">
        {t(
          "Addresses saved on this device",
          "Adresses enregistrées sur cet appareil",
          "Direcciones guardadas en este dispositivo",
        )}
      </summary>
      <p className="mt-2 text-xs text-muted-foreground">
        {t(
          "Remove an address from this browser without changing your orders.",
          "Supprimez une adresse de ce navigateur sans modifier vos commandes.",
          "Elimina una dirección de este navegador sin modificar tus pedidos.",
        )}
      </p>
      <ul className="mt-3 space-y-2">
        {savedAddresses.map((address) => {
          const label = [address.street, address.unit, address.postalCode]
            .filter(Boolean)
            .join(", ");
          return (
            <li
              key={address.id}
              className="flex flex-wrap items-center gap-2 border border-border p-2"
            >
              <MapPin className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
              <span className="min-w-0 flex-1 break-words text-sm">{label}</span>
              {onSelect && (
                <button
                  type="button"
                  aria-label={
                    t("Use address", "Utiliser l’adresse", "Usar dirección") + ": " + label
                  }
                  onClick={() => onSelect(address)}
                  className="border border-border px-3 py-2 text-xs focus-ppp hover:border-primary"
                >
                  {t("Use", "Utiliser", "Usar")}
                </button>
              )}
              <button
                type="button"
                aria-label={
                  t("Remove address", "Supprimer l’adresse", "Eliminar dirección") + ": " + label
                }
                onClick={() => removeSavedAddress(address.id)}
                className="inline-flex items-center gap-1 border border-border px-3 py-2 text-xs focus-ppp hover:text-destructive"
              >
                <Trash2 className="h-4 w-4" aria-hidden="true" />
                {t("Remove", "Supprimer", "Eliminar")}
              </button>
            </li>
          );
        })}
      </ul>
    </details>
  );
}
