import { Book } from '@/lib/types';

interface BookCardProps {
  book: Book;
}

export default function BookCard({ book }: BookCardProps) {
  return (
    <div className="border border-gray-200 p-5 rounded-2xl shadow-sm hover:shadow-lg transition flex flex-col justify-between bg-white">
      <div>
        <h2 className="text-xl font-bold text-gray-900">{book.title}</h2>
        <p className="text-gray-600 mb-4">{book.author}</p>
      </div>
      
      <div className="flex items-center justify-between mt-4">
        {/* Narxni ko'rsatish */}
        <span className="text-lg font-semibold text-green-600">
          {book.price.toLocaleString()} so'm
        </span>
        
        {/* Sotuvda bor-yo'qligini ko'rsatuvchi belgi */}
        {book.inStock ? (
          <span className="bg-blue-100 text-blue-700 text-xs px-3 py-1 rounded-full font-medium">
            Sotuvda bor
          </span>
        ) : (
          <span className="bg-red-100 text-red-700 text-xs px-3 py-1 rounded-full font-medium">
            Qolmagan
          </span>
        )}
      </div>
    </div>
  );
}