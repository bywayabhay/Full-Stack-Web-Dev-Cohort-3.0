export default function UserCard({id, user, onUpdate, deleteUser}) {
  return (
    <article className="flex aspect-square w-full max-w-sm flex-col gap-4 rounded-xl border border-zinc-800 bg-zinc-950 p-5">
      <div className="grid h-28 shrink-0 place-items-center rounded-lg bg-zinc-900">
        {user.image ? (
          <img
            src={user.image}
            alt=""
            width="88"
            height="88"
            className="size-22 rounded-full bg-zinc-800 object-cover"
          />
        ) : (
          <span className="grid size-22 place-items-center rounded-full bg-zinc-800 text-2xl font-semibold uppercase">
            {user.name?.trim().charAt(0)}
          </span>
        )}
      </div>
      <div className="min-w-0 space-y-1">
        <h2 className="wrap-anywhere text-lg font-semibold">{user.name}</h2>
        <p className="wrap-anywhere text-sm text-zinc-400">{user.email}</p>
        <p className="wrap-anywhere text-sm text-zinc-400">{user.contact}</p>
      </div>
      <div className="mt-auto flex flex-wrap gap-2">
        <button
          onClick={onUpdate}
          type="button"
          className="rounded-md border border-zinc-700 px-3 py-1.5 text-sm hover:bg-zinc-800"
        >
          Update
        </button>
        <button
          onClick={() => {
            return deleteUser(id);
          }}
          type="button"
          className="rounded-md border border-zinc-700 px-3 py-1.5 text-sm text-red-300 hover:bg-zinc-800"
        >
          Delete
        </button>
      </div>
    </article>
  );
}
