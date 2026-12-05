/** Paper page head for the business sub-pages. */
export default function BizPageHead({
  marker,
  title,
  mark,
  lead,
  children,
}: {
  marker: string;
  title: string;
  mark?: string;
  lead: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="bz-wrap" aria-labelledby="bz-ph">
      <div className="bz-phead">
        <div>
          <p className="bz-mk" data-fade="">
            {marker}
          </p>
          <h1 id="bz-ph" className="bz-serif bz-phead-h">
            <span className="bz-line">
              <span>
                {title}
                {mark ? (
                  <>
                    {" "}
                    <span className="bz-hl">{mark}</span>
                  </>
                ) : null}
              </span>
            </span>
          </h1>
        </div>
        <div data-fade="" data-delay="0.2">
          <p className="bz-lead">{lead}</p>
          {children}
        </div>
      </div>
    </section>
  );
}
