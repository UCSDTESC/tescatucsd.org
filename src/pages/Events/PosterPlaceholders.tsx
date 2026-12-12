/**
 * Plain boxes in the shape of posters, shown while the events are being read from the portal,
 * so the page keeps its shape. `className` is the grid they stand in (the same one the real posters use).
 */
export default function PosterPlaceholders({ count, className }: { count: number; className: string }) {
  return (
    <ul aria-hidden="true" className={className}>
      {Array.from({ length: count }, (_, i) => (
        <li key={i} className="aspect-[4/5] rounded-sm bg-skel" />
      ))}
    </ul>
  );
}
