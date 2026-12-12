import { useForm } from "react-hook-form";

export default function TaskForm({ onCreateTask }) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      title: "",
      priority: "medium",
      description: "",
    },
  });

  function onSubmit(data) {
    onCreateTask(data);
    reset();
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="mx-auto mt-8 max-w-4xl space-y-4 rounded-2xl bg-neutral-900 p-5 text-white"
    >
      <div className="grid gap-4 sm:grid-cols-[minmax(0,1fr)_10rem]">
        <div>
          <label htmlFor="task-title" className="mb-2 block font-bold">
            Task title
          </label>

          <input
            {...register("title", {
              required: "Task title is required",
              validate: (value) =>
                value.trim().length > 0 || "Title cannot be empty",
            })}
            id="task-title"
            type="text"
            placeholder="e.g. Review React notes"
            className="min-h-11 w-full rounded-lg border-2 border-neutral-700 bg-black px-3 placeholder:text-neutral-400 focus:border-sky-300"
          />

          {errors.title && (
            <p className="mt-2 text-sm text-red-400">{errors.title.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="task-priority" className="mb-2 block font-bold">
            Priority
          </label>

          <select
            {...register("priority")}
            id="task-priority"
            className="min-h-11 w-full rounded-lg border-2 border-neutral-700 bg-black px-3 focus:border-sky-300"
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="task-description" className="mb-2 block font-bold">
          Description{" "}
          <span className="text-sm font-normal text-neutral-400">
            (optional)
          </span>
        </label>

        <textarea
          {...register("description")}
          id="task-description"
          rows={3}
          className="block w-full resize-y rounded-lg border-2 border-neutral-700 bg-black px-3 py-2 focus:border-sky-300"
        />
      </div>

      <button
        type="submit"
        className="min-h-11 cursor-pointer rounded-lg bg-sky-300 px-4 font-bold text-black shadow-[3px_3px_0_#fff] hover:bg-sky-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white active:translate-y-0.5"
      >
        Add task
      </button>
    </form>
  );
}
