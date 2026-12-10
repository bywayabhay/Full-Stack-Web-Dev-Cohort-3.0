import { useRef } from "react";

const Form = () => {
  const fieldClass =
    "w-full rounded-lg border-2 border-zinc-900 bg-white px-3 py-2 text-sm text-zinc-900 shadow-[2px_2px_0_#18181b] focus:outline-hidden focus-visible:border-indigo-700";

  const formRef = useRef({});
  const handleSubmit = (event) => {
    event.preventDefault();
    console.log(`Poduct Name : ${formRef.current.ProductName.value}`);
    console.log(`Price : ${formRef.current.Price.value}`);
    console.log(`Category : ${formRef.current.Category.value}`);
    console.log(`Image URL : ${formRef.current.Image.value}`);
  };

  return (
    <main className="min-h-screen bg-black px-4 py-10 sm:py-16">
      <form
        onSubmit={handleSubmit}
        className="mx-auto grid max-w-lg gap-4 rounded-2xl border-2 border-zinc-900 bg-amber-50 p-5 shadow-[5px_5px_0_#facc15] sm:grid-cols-2 sm:p-6"
      >
        <label className="grid gap-1.5 text-sm font-medium text-zinc-700 sm:col-span-2">
          Product name
          <input
            ref={(event) => (formRef.current.ProductName = event)}
            className={fieldClass}
            type="text"
          />
        </label>

        <label className="grid gap-1.5 text-sm font-medium text-zinc-700">
          Price
          <input
            ref={(event) => (formRef.current.Price = event)}
            className={fieldClass}
            type="text"
            inputMode="decimal"
          />
        </label>

        <label className="grid gap-1.5 text-sm font-medium text-zinc-700">
          Category
          <select
            ref={(event) => (formRef.current.Category = event)}
            className={`${fieldClass}
              supports-[appearance:base-select]:[appearance:base-select]
              [&::picker(select)]:[appearance:base-select]
              [&::picker(select)]:my-1.5 [&::picker(select)]:rounded-xl
              [&::picker(select)]:border-2 [&::picker(select)]:border-zinc-900
              [&::picker(select)]:bg-amber-50 [&::picker(select)]:p-1
              [&::picker(select)]:text-zinc-900
              [&::picker(select)]:shadow-[3px_3px_0_#facc15]
              supports-[appearance:base-select]:[&>option]:rounded-md
              supports-[appearance:base-select]:[&>option]:px-3
              supports-[appearance:base-select]:[&>option]:py-2
              supports-[appearance:base-select]:[&>option:checked]:bg-amber-100
              supports-[appearance:base-select]:[&>option:is(:hover,:focus-visible)]:bg-amber-200`}
          >
            <option value="MENS">Men</option>
            <option value="WOMENS">Women</option>
            <option value="KID's">Kids</option>
          </select>
        </label>

        <label className="grid gap-1.5 text-sm font-medium text-zinc-700 sm:col-span-2">
          Image
          <input
            ref={(event) => (formRef.current.Image = event)}
            className={fieldClass}
            type="text"
          />
        </label>

        <button
          type="submit"
          className="rounded-lg border-2 border-zinc-900 bg-yellow-400 px-4 py-2 text-sm font-semibold text-zinc-900 shadow-[2px_2px_0_#18181b] hover:bg-yellow-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-700 sm:col-span-2"
        >
          Submit
        </button>
      </form>
    </main>
  );
};

export default Form;
