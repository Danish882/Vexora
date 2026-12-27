// Section title: plain part + gradient part, optional subtitle.
export default function SectionHeading({ lead, grad, text, center = false }) {
  return (
    <div className={`mb-8 ${center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}`}>
      <h2 className="text-2xl font-extrabold uppercase tracking-tight text-navy sm:text-3xl">
        {lead} <span className="text-gradient">{grad}</span>
      </h2>
      {text && <p className="mt-3 text-body">{text}</p>}
    </div>
  );
}
