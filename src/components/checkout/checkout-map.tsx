/**
 * A small map of one address. The iframe is mounted only after the customer explicitly chooses to show it.
 */
export function CheckoutMap({ query, title }: { query: string; title: string }) {
  return (
    <iframe
      title={title}
      src={`https://maps.google.com/maps?q=${encodeURIComponent(query)}&z=15&output=embed`}
      loading="lazy"
      referrerPolicy="no-referrer"
      className="h-44 w-full border border-border grayscale-[30%] sm:h-52"
    />
  );
}
