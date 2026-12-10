import { useForm } from "react-hook-form";

export default function Form({ users, onCreateUser, editingUser, onSaveUpdate }) {
  let {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    mode: "onChange",
    defaultValues: editingUser ?? {
      name: "Abhay Singh",
      email: "abc@gmail.com",
      contact: "1234567890",
      image: "https://api.dicebear.com/11.x/lorelei/svg?seed=p4zwq28c",
    },
  });

  let formSubmit = (data) => {
    if (editingUser) { // 1
      onSaveUpdate(data); // async -> setUsers // 3
      // localStorage.setItem("users", JSON.stringify(users)); // 2
      return; // 4
    }
    onCreateUser(data); // 5
    // localStorage.setItem("users", JSON.stringify(users)); // 7
  }; // 6
  return (
    <section className="rounded-xl border border-zinc-800 bg-zinc-950 p-6">
      <h2 className="mb-6 text-xl font-semibold">
        {editingUser ? "Update user" : "Create user"}
      </h2>

      <form onSubmit={handleSubmit(formSubmit)} className="space-y-4">
        <div>
          <label htmlFor="name" className="mb-1 block text-sm">
            Name
          </label>
          <input
            {...register("name", {
              required: "Name is required",
              pattern: {
                value: /^[A-Za-z]+(?: [A-Za-z]+)*$/,
                message: "Enter a valid name",
              },
            })}
            id="name"
            type="text"
            autoComplete="name"
            className="w-full rounded-lg border border-zinc-700 bg-black px-3 py-2 focus:border-zinc-400 focus:outline-none"
          />
          {errors.name && (
            <p className="mt-1.5 text-sm text-rose-400">
              {errors.name.message}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="email" className="mb-1 block text-sm">
            Email
          </label>
          <input
            {...register("email", {
              required: "Mail is required",
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: "Enter a valid email address",
              },
            })}
            id="email"
            type="email"
            autoComplete="email"
            className="w-full rounded-lg border border-zinc-700 bg-black px-3 py-2 focus:border-zinc-400 focus:outline-none"
          />
          {errors.email && (
            <p className="mt-1.5 text-sm text-rose-400">
              {errors.email.message}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="contact" className="mb-1 block text-sm">
            Phone
          </label>
          <input
            {...register("contact", {
              required: "Phone number is required",
              minLength: {
                value: 10,
                message: "Minimum 10 digits are required",
              },
              maxLength: {
                value: 10,
                message:
                  "Wrong Number, A mobile number can have only 10 digits",
              },
            })}
            id="contact"
            type="tel"
            autoComplete="tel"
            className="w-full rounded-lg border border-zinc-700 bg-black px-3 py-2 focus:border-zinc-400 focus:outline-none"
          />
          {errors.contact && (
            <p className="mt-1.5 text-sm text-rose-400">
              {errors.contact.message}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="image" className="mb-1 block text-sm">
            Profile image URL
          </label>
          <input
            {...register("image")}
            id="image"
            type="url"
            placeholder="https://example.com/avatar.png"
            className="w-full rounded-lg border border-zinc-700 bg-black px-3 py-2 focus:border-zinc-400 focus:outline-none"
          />
        </div>

        <button
          type="submit"
          className="w-full cursor-pointer rounded-lg bg-white px-4 py-2.5 text-sm font-semibold text-black transition-colors hover:bg-zinc-200"
        >
          {editingUser ? "Save changes" : "Create user"}
        </button>
      </form>
    </section>
  );
}
