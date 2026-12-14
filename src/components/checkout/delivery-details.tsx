import { useEffect, useId, useRef, useState } from "react";
import { Crosshair, Loader2, MapPin } from "lucide-react";
import {
  DELIVERY_FEE_CENTS,
  RESTAURANT_COORDS,
  deliversTo,
  distanceKm,
  postalCodeOf,
} from "@/config/delivery";
import { usePPP, type SavedAddress } from "@/context/ppp-store";
import { LocalSavedAddresses } from "@/components/account/local-saved-addresses";
import type { Location } from "@/data/menu";
import { cn } from "@/lib/utils";
import {
  addressAt,
  currentPosition,
  searchAddresses,
  type AddressSuggestion,
} from "./address-search";
import { CheckoutMap } from "./checkout-map";
import { deliveryAreaStatus, type DeliveryAddressValue } from "./checkout-values";
import { fieldClass, hintClass, labelClass, missingClass } from "./styles";

export function DeliveryDetails({
  value,
  onChange,
  location,
  highlight,
}: {
  value: DeliveryAddressValue;
  onChange: (next: DeliveryAddressValue) => void;
  location: Location | null;
  /** After "Place order" with an incomplete address. */
  highlight: boolean;
}) {
  const { t } = usePPP();
  const listId = useId();
  const [query, setQuery] = useState(value.street);
  const [suggestions, setSuggestions] = useState<AddressSuggestion[]>([]);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const [locating, setLocating] = useState(false);
  const [locateError, setLocateError] = useState<string | null>(null);
  const [searching, setSearching] = useState(false);
  const [showMap, setShowMap] = useState(false);
  const searchController = useRef<AbortController | null>(null);

  useEffect(() => {
    setQuery(value.street);
    setShowMap(false);
  }, [value.street, value.city, value.postalCode]);

  // Do not send typed address text to Photon until the customer explicitly asks for suggestions.
  useEffect(() => () => searchController.current?.abort(), []);

  const requestSuggestions = async () => {
    if (query.trim().length < 3) return;
    searchController.current?.abort();
    const controller = new AbortController();
    searchController.current = controller;
    setSearching(true);
    setSuggestions([]);
    setOpen(false);
    const found = await searchAddresses(query, controller.signal);
    if (controller.signal.aborted) return;
    setSearching(false);
    setSuggestions(found);
    setActive(-1);
    setOpen(found.length > 0);
  };

  const choose = (s: AddressSuggestion) => {
    searchController.current?.abort();
    setSearching(false);
    setOpen(false);
    onChange({
      ...value,
      street: s.street,
      city: s.city,
      postalCode: s.postalCode || value.postalCode,
      lat: s.lat,
      lng: s.lng,
    });
  };

  const pickSaved = (a: SavedAddress) => {
    setOpen(false);
    onChange({
      street: a.street,
      unit: a.unit ?? "",
      city: a.city,
      postalCode: a.postalCode,
      instructions: a.instructions ?? "",
      lat: null,
      lng: null,
    });
  };

  const locate = async () => {
    setLocating(true);
    setLocateError(null);
    const here = await currentPosition();
    const found = here ? await addressAt(here.lat, here.lng) : null;
    setLocating(false);
    if (found) choose(found);
    else
      setLocateError(
        here
          ? t(
              "We found your position but not a street address. Type it below.",
              "Nous avons votre position, mais pas d'adresse. Tapez-la ci-dessous.",
              "Encontramos tu posición pero no una dirección. Escríbela abajo.",
            )
          : t(
              "Location is off or blocked. Allow it in your browser, or type the address.",
              "La localisation est désactivée ou bloquée. Autorisez-la, ou tapez l'adresse.",
              "La ubicación está desactivada o bloqueada. Permítela o escribe la dirección.",
            ),
      );
  };

  const status = deliveryAreaStatus(value);
  const streetMissing = highlight && !value.street.trim();
  const postalMissing = highlight && !postalCodeOf(value.postalCode);
  const km =
    value.lat !== null && value.lng !== null
      ? distanceKm(RESTAURANT_COORDS, { lat: value.lat, lng: value.lng })
      : null;
  const mapQuery =
    status === "incomplete"
      ? null
      : `${value.street}, ${value.city || "Montréal"}, QC ${postalCodeOf(value.postalCode)}`;
  const alternatives = [
    { label: "Uber Eats", href: location?.links.uberEatsUrl },
    { label: "DoorDash", href: location?.links.doorDashUrl },
    { label: "SkipTheDishes", href: location?.links.skipUrl },
  ].filter((a): a is { label: string; href: string } => Boolean(a.href));

  return (
    <div className="grid gap-4">
      <LocalSavedAddresses onSelect={pickSaved} />

      <div className="relative">
        <label htmlFor={`${listId}-street`} className={labelClass}>
          {t("Delivery address", "Adresse de livraison", "Dirección de entrega")}
        </label>
        <div className="mt-1.5 flex gap-2">
          <input
            id={`${listId}-street`}
            role="combobox"
            aria-expanded={open}
            aria-controls={`${listId}-list`}
            aria-autocomplete="list"
            aria-invalid={streetMissing || undefined}
            autoComplete="street-address"
            placeholder={t(
              "Start typing: 5800 Monkland…",
              "Commencez à taper : 5800 Monkland…",
              "Empieza a escribir: 5800 Monkland…",
            )}
            value={query}
            onChange={(e) => {
              searchController.current?.abort();
              setSearching(false);
              setSuggestions([]);
              setOpen(false);
              setQuery(e.target.value);
              onChange({ ...value, street: e.target.value, lat: null, lng: null });
            }}
            onKeyDown={(e) => {
              if (!open || !suggestions.length) return;
              if (e.key === "ArrowDown") {
                e.preventDefault();
                setActive((i) => Math.min(i + 1, suggestions.length - 1));
              } else if (e.key === "ArrowUp") {
                e.preventDefault();
                setActive((i) => Math.max(i - 1, 0));
              } else if (e.key === "Enter" && active >= 0) {
                e.preventDefault();
                choose(suggestions[active]!);
              } else if (e.key === "Escape") {
                setOpen(false);
              }
            }}
            onBlur={() => setTimeout(() => setOpen(false), 150)}
            className={cn(fieldClass, "mt-0 flex-1", streetMissing && missingClass)}
          />
          <button
            type="button"
            onClick={() => void locate()}
            disabled={locating}
            aria-label={t("Use my location", "Utiliser ma position", "Usar mi ubicación")}
            className="flex h-12 shrink-0 items-center gap-2 border border-border px-3 text-xs font-bold uppercase tracking-widest focus-ppp hover:border-primary disabled:opacity-60"
          >
            {locating ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Crosshair className="h-4 w-4 text-primary" />
            )}
            <span className="hidden sm:inline">{t("Locate me", "Me localiser", "Ubicarme")}</span>
          </button>
        </div>
        {open && (
          <ul
            id={`${listId}-list`}
            role="listbox"
            className="absolute inset-x-0 top-full z-30 mt-1 max-h-72 overflow-auto border border-border bg-background shadow-xl"
          >
            {suggestions.map((s, i) => (
              <li
                key={s.label}
                role="option"
                aria-selected={i === active}
                onMouseDown={(e) => {
                  e.preventDefault();
                  choose(s);
                }}
                className={cn(
                  "flex cursor-pointer items-center gap-2 px-3 py-3 text-sm",
                  i === active ? "bg-muted" : "hover:bg-muted",
                )}
              >
                <MapPin className="h-4 w-4 shrink-0 text-muted-foreground" />
                {s.label}
              </li>
            ))}
          </ul>
        )}
        {query.trim().length >= 3 && (
          <div className="mt-2 grid gap-2 sm:grid-cols-[auto_1fr] sm:items-center">
            <button
              type="button"
              onClick={() => void requestSuggestions()}
              disabled={searching}
              className="border border-border px-3 py-2 text-xs font-bold uppercase tracking-widest focus-ppp hover:border-primary disabled:opacity-60"
            >
              {searching
                ? t("Searching…", "Recherche…", "Buscando…")
                : t("Find address suggestions", "Rechercher des suggestions", "Buscar sugerencias")}
            </button>
            <p className="text-[0.65rem] text-muted-foreground">
              {t(
                "Only if you click this button, the text you typed is sent to Photon/Komoot (OpenStreetMap) for address suggestions. You can also type the full address yourself.",
                "Seulement si vous cliquez ici, le texte saisi est envoyé à Photon/Komoot (OpenStreetMap) pour obtenir des suggestions. Vous pouvez aussi saisir l’adresse complète vous-même.",
                "Solo si pulsas este botón, el texto escrito se envía a Photon/Komoot (OpenStreetMap) para sugerencias. También puedes escribir la dirección completa.",
              )}
            </p>
          </div>
        )}
        {streetMissing && (
          <span className={hintClass}>
            {t("Address required", "Adresse obligatoire", "Dirección obligatoria")}
          </span>
        )}
        <p className="mt-1 text-[0.65rem] text-muted-foreground">
          {t(
            "If you choose Locate me, your device coordinates are sent to OpenStreetMap/Nominatim to look up the address.",
            "Si vous choisissez Me localiser, les coordonnées de votre appareil sont envoyées à OpenStreetMap/Nominatim pour rechercher l’adresse.",
            "Si eliges Ubicarme, las coordenadas de tu dispositivo se envían a OpenStreetMap/Nominatim para buscar la dirección.",
          )}
        </p>
        {locateError && (
          <span className="mt-1 block text-xs text-muted-foreground">{locateError}</span>
        )}
      </div>

      <div className="grid grid-cols-2 gap-3">
        <label className="block">
          <span className={labelClass}>{t("Apt / unit", "App. / unité", "Depto. / unidad")}</span>
          <input
            value={value.unit}
            onChange={(e) => onChange({ ...value, unit: e.target.value })}
            autoComplete="address-line2"
            className={fieldClass}
          />
        </label>
        <label className="block">
          <span className={labelClass}>{t("Postal code", "Code postal", "Código postal")}</span>
          <input
            value={value.postalCode}
            onChange={(e) => onChange({ ...value, postalCode: e.target.value.toUpperCase() })}
            autoComplete="postal-code"
            placeholder="H4A 1G1"
            maxLength={7}
            aria-invalid={postalMissing || undefined}
            className={cn(fieldClass, postalMissing && missingClass)}
          />
          {postalMissing && (
            <span className={hintClass}>
              {t("Postal code required", "Code postal obligatoire", "Código postal obligatorio")}
            </span>
          )}
        </label>
      </div>

      <label className="block">
        <span className={labelClass}>
          {t(
            "Instructions for the driver (optional)",
            "Instructions pour le livreur (facultatif)",
            "Instrucciones para el repartidor (opcional)",
          )}
        </span>
        <input
          value={value.instructions}
          onChange={(e) => onChange({ ...value, instructions: e.target.value })}
          maxLength={120}
          placeholder={t(
            "Buzz 302, side door…",
            "Sonnez au 302, porte de côté…",
            "Timbre 302, puerta lateral…",
          )}
          className={fieldClass}
        />
      </label>

      {status === "served" && (
        <p className="border border-border px-4 py-3 text-sm">
          <span className="font-semibold text-emerald-400">
            {t("We deliver here", "Nous livrons ici", "Entregamos aquí")}
          </span>
          {" · "}
          {t("Delivery fee", "Frais de livraison", "Envío")} $
          {(DELIVERY_FEE_CENTS / 100).toFixed(2)}
          {km !== null && ` · ${km.toFixed(1)} km`}
        </p>
      )}
      {status === "outside" && (
        <div className="border-2 border-destructive px-4 py-3 text-sm">
          <p className="font-semibold">
            {t(
              "We don't deliver to this postal code yet.",
              "Nous ne livrons pas encore à ce code postal.",
              "Aún no entregamos en este código postal.",
            )}
          </p>
          <p className="mt-1 text-muted-foreground">
            {t(
              "Choose pickup, or order delivery on:",
              "Choisissez la cueillette, ou commandez la livraison sur :",
              "Elige recoger, o pide entrega en:",
            )}{" "}
            {alternatives.length
              ? alternatives.map((a, i) => (
                  <span key={a.label}>
                    {i > 0 && " · "}
                    <a href={a.href} target="_blank" rel="noreferrer" className="underline">
                      {a.label}
                    </a>
                  </span>
                ))
              : "Uber Eats · DoorDash · SkipTheDishes"}
          </p>
        </div>
      )}

      {mapQuery && (
        <div className="grid gap-2">
          {showMap ? (
            <>
              <CheckoutMap
                query={mapQuery}
                title={t(
                  "Delivery address map",
                  "Carte de l'adresse de livraison",
                  "Mapa de la dirección",
                )}
              />
              <button
                type="button"
                onClick={() => setShowMap(false)}
                className="justify-self-start text-xs uppercase tracking-widest text-muted-foreground underline focus-ppp"
              >
                {t("Hide map", "Masquer la carte", "Ocultar mapa")}
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                onClick={() => setShowMap(true)}
                className="justify-self-start border border-border px-3 py-2 text-xs font-bold uppercase tracking-widest focus-ppp hover:border-primary"
              >
                {t(
                  "Show map with Google Maps",
                  "Afficher la carte avec Google Maps",
                  "Mostrar mapa con Google Maps",
                )}
              </button>
              <p className="text-[0.65rem] text-muted-foreground">
                {t(
                  "The address is sent to Google Maps only if you choose to show the map.",
                  "L’adresse est envoyée à Google Maps seulement si vous choisissez d’afficher la carte.",
                  "La dirección se envía a Google Maps solo si eliges mostrar el mapa.",
                )}
              </p>
            </>
          )}
        </div>
      )}

      <p className="text-[0.65rem] text-muted-foreground">
        {t(
          "Delivered by a DoorDash or Uber courier, or our own driver. Address search © OpenStreetMap.",
          "Livré par un livreur DoorDash ou Uber, ou par notre livreur. Recherche d'adresse © OpenStreetMap.",
          "Entregado por un repartidor de DoorDash o Uber, o nuestro repartidor. Búsqueda © OpenStreetMap.",
        )}
      </p>
    </div>
  );
}
