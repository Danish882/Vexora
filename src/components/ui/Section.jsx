// Standard page section: vertical spacing + centred container.
export default function Section({ children, className = "", id }) {
  return (
    <section id={id} className={`py-10 lg:py-14 ${className}`}>
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">{children}</div>
    </section>
  );
}
