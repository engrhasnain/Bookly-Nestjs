export interface Book {
  id: number;
  title: string;
  author: string;
  price: number;
  pages: number;
  published_year: number;
  in_stock: boolean;
}

export const booksData: Book[] = [
  // Add your books data here, for example:
  {
    id: 1,
    title: "The Great Gatsby",
    author: "F. Scott Fitzgerald",
    price: 15,
    pages: 180,
    published_year: 1925,
    in_stock: true
  }
  // ... more books
];