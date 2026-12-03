import Split from "./Split";

/** Opening block for inner pages: marker, oversized title, a lead and an aside. */
export default function PageHead({
  marker,
  title,
  accentFrom,
  lead,
  aside,
}: {
  marker: string;
  title: string;
  accentFrom?: number;
  lead?: string;
  aside?: React.ReactNode;
}) {
  return (
    <header className="phead">
      <div className="wrap">
        <p className="mk mk-row" data-fade="intro">
          {marker}
        </p>
        <Split as="h1" text={title} accentFrom={accentFrom} className="d-xxl mt-s" trigger="ready" />
        {(lead || aside) && (
          <div className="phead-meta">
            {lead ? (
              <p className="t-lead" data-fade="intro" data-delay="0.3">
                {lead}
              </p>
            ) : (
              <span />
            )}
            <div data-fade="intro" data-delay="0.45">
              {aside}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
