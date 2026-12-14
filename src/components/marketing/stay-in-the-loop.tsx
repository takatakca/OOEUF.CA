import { usePPP } from "@/context/ppp-store";

/** No subscription service is connected. Do not collect contact details until it is. */
export function StayInTheLoop({ compact = false }: { compact?: boolean }) {
  const { t } = usePPP();

  return (
    <section
      className={`border border-border bg-card ${compact ? "p-4" : "p-5 sm:p-7"}`}
      aria-labelledby="stay-loop-title"
    >
      <p className="font-display text-[0.6rem] uppercase tracking-[0.35em] text-accent">
        {t("Marketing", "Marketing", "Marketing")}
      </p>
      <h2
        id="stay-loop-title"
        className="mt-1 font-display text-3xl uppercase leading-none sm:text-4xl"
      >
        {t("Stay in the loop", "Restez informé", "Mantente al día")}
      </h2>
      <p className="mt-3 text-sm text-muted-foreground">
        {t(
          "Subscriptions are not available yet. No contact details are requested here.",
          "Les abonnements ne sont pas encore disponibles. Aucune coordonnée n’est demandée ici.",
          "Las suscripciones aún no están disponibles. No se solicitan datos de contacto aquí.",
        )}
      </p>
    </section>
  );
}
