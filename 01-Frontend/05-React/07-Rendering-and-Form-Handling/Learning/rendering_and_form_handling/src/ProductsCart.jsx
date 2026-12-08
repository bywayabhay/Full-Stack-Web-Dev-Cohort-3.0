const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

export default function ProductsCart({ product, del }) {
  // del();

  return (
    <li className="flex flex-col rounded-xl border border-zinc-800 bg-zinc-950 p-5">
      <img
        src={product.image}
        alt={product.name}
        loading="lazy"
        className="mb-4 aspect-square w-full rounded-lg bg-zinc-200 object-contain p-3"
      />
      <h2 className="mb-5 font-medium">{product.name}</h2>
      <div className="mt-auto flex items-center justify-between gap-3">
        <p className="text-sm font-semibold text-zinc-300 tabular-nums">
          {currency.format(product.price)}
        </p>
        <button
          onClick={() => {
            del(product.id);
          }}
          type="button"
          aria-label={`Delete ${product.name}`}
          className="cursor-pointer rounded-md border border-red-400/25 px-3 py-1.5 text-sm font-medium text-red-300 hover:bg-red-400/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-300"
        >
          Delete
        </button>
      </div>
    </li>
  );
}
