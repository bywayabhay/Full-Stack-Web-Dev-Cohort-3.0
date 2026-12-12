export default function StatCard({ label, value, children }) {
  return (
    <article className="bg-black text-white">
      <h3 className="mb-2 text-sm font-bold">{label}</h3>
      <strong className="inline-flex min-w-14 items-center justify-center rounded-full bg-lime-300 px-4 py-2 text-2xl font-black text-black">
        {value}
      </strong>
      {children}
    </article>
  );
}
