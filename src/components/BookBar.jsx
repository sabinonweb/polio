export default function BookBar({ book }) {
  const height = 120 + book.progress; // dynamic height

  return (
    <div className="flex flex-col items-center group">
      <div
        className="relative w-12 rounded-md bg-gradient-to-b from-neutral-700 to-neutral-900 shadow-lg flex items-end justify-center"
        style={{ height: `${height}px` }}
      >
        {/* Glow dot */}
        <div
          className={`absolute top-2 w-2 h-2 rounded-full ${
            book.progress > 80 ? "bg-yellow-400" : "bg-green-400"
          } shadow-[0_0_8px_currentColor]`}
        />

        {/* Vertical text */}
        <span className="text-[10px] text-neutral-300 rotate-[-90deg] whitespace-nowrap mb-4 opacity-70 group-hover:opacity-100 transition">
          {book.title}
        </span>
      </div>
    </div>
  );
}
