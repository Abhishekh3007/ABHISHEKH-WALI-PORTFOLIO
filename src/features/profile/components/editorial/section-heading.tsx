export function SectionHeading({
  number,
  title,
  note,
}: {
  number: string;
  title: string;
  note?: string;
}) {
  return (
    <header className="section-heading">
      <div>
        <span className="folio-label section-number">{number} /</span>
        <h2>{title}</h2>
      </div>
      {note && <p>{note}</p>}
    </header>
  );
}
