import BookShelf from "../components/BookShelf";
import { books } from "../data/books";

export default function ReadingList() {
  const booksRead = books.read.length;

  return (
    <div className="min-h-screen bg-black text-white flex flex-col md:flex-row gap-10 p-8">
      {/* Left Side */}
      <div className="md:w-1/3">
        <h1 className="text-3xl font-bold mb-3">
          Sabin&apos;s Own Little Elysium
        </h1>

        <p className="text-neutral-400 text-lg mb-2">{booksRead} books read</p>

        <p className="text-neutral-500 text-sm">
          A quiet archive of ideas, stories, and philosophies.
        </p>
      </div>

      {/* Right Side */}
      <div className="md:w-2/3 space-y-14">
        <BookShelf title="Currently Reading" books={books.reading} />

        <BookShelf title="Books Read" books={books.read} />

        <BookShelf title="Want To Read" books={books.wantToRead} />
      </div>
    </div>
  );
}
