import { useForm } from "react-hook-form";
const RHF = () => {
  console.log("rendering...");

  let {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const formSumbit = (data) => {
    console.log(data);
    reset();
  };

  return (
    <main className="min-h-screen bg-black px-4 py-10 text-white">
      <form
        className="mx-auto grid max-w-sm gap-3 rounded-lg border border-zinc-700 p-5"
        onSubmit={handleSubmit(formSumbit)}
      >
        <h1 className="text-xl font-bold text-pink-300">Anime watchlist</h1>

        <label htmlFor="title">Anime title</label>
        <input
          id="title"
          {...register("AnimeTitle")}
          type="text"
          className="rounded bg-white px-3 py-2 text-black"
          required
        />

        <label htmlFor="status">Watch status</label>
        <select
          {...register("WatchStatus")}
          id="status"
          className="rounded bg-white px-3 py-2 text-black"
        >
          <option value="planned">Plan to watch</option>
          <option value="watching">Watching</option>
          <option value="completed">Completed</option>
        </select>

        <label htmlFor="genre">Genre</label>
        <input
          {...register("Genre")}
          id="genre"
          type="text"
          className="rounded bg-white px-3 py-2 text-black"
        />

        <label htmlFor="episodes">Episode count</label>
        <input
          {...register("EpisodeCount")}
          id="episodes"
          type="number"
          min="1"
          className="rounded bg-white px-3 py-2 text-black"
        />

        <label htmlFor="notes">Notes</label>
        <textarea
          {...register("Notes")}
          id="notes"
          rows="3"
          className="rounded bg-white px-3 py-2 text-black"
        />
        <button
          type="submit"
          className="rounded bg-pink-300 px-3 py-2 font-bold text-black"
        >
          Submit
        </button>
      </form>
    </main>
  );
};

export default RHF;
