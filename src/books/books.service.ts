import { Injectable } from '@nestjs/common';
import { booksData, Book } from './data/books.data';
import { CreateBookDto } from './dto/create-book.dto';

@Injectable()
export class BooksService {
    private books: Book[] = [...booksData]

    finalAll(): Book[] {
        return this.books;
    }

    create(CreateBookDto : CreateBookDto) : Book {
        const newBook: Book = {
            id : this.books.length + 1,
            ...CreateBookDto,
        };

        this.books.push(newBook)
        return newBook
    }
}
