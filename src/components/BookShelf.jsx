import BookBar from "./BookBar";

export default function Bookshelf({ title, books }) {
  return (
    <div className="mb-16">
      <h2 className="text-green-400 tracking-widest mb-6 uppercase text-sm">
        {title}
      </h2>

      <div className="flex items-end gap-4 border-b border-neutral-700 pb-4">
        {books.map((book, index) => (
          <BookBar key={index} book={book} />
        ))}
      </div>
    </div>
  );
}
