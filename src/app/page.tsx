import BookCard from '@/components/BookCard';
import { Book } from '@/lib/types';

export default function Home() {
  const books: Book[] = [
    {
      id: '1',
      title: 'O\'tgan kunlar',
      author: 'Abdulla Qodiriy',
      price: 45000,
      inStock: true,
    },
    {
      id: '2',
      title: 'Shum bola',
      author: 'G\'afur G\'ulom',
      price: 30000,
      inStock: false,
    },
    {
      id: '3',
      title: 'Raqamli Qal\'a',
      author: 'Den Braun',
      price: 65000,
      inStock: true,
    }
  ];

  return (
    <main className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-4xl mx-auto">
        
        <header className="mb-8">
          <h1 className="text-4xl font-extrabold text-gray-800">
            📚 Onlayn Kitob Do'koni
          </h1>
          <p className="text-gray-500 mt-2">
            Eng sara kitoblarni bizdan toping.
          </p>
        </header>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {books.map((book) => (
            <BookCard key={book.id} book={book} />
          ))}
        </div>

      </div>
    </main>
  );
}