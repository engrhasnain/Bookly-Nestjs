import { Controller, Get, Post, Body } from '@nestjs/common';
import { BooksService } from './books.service';
import { CreateBookDto } from './dto/create-book.dto';
import { BookResponseDto } from './dto/book-response.dto';

@Controller('api/books')
export class BooksController {
    constructor(private readonly booksService: BooksService) {}

    @Get('get')
    async getBooks(): Promise<BookResponseDto[]>{
        return this.booksService.finalAll()
    }

    @Post('create')
    async createBook(@Body() CreateBookDto: CreateBookDto): Promise<BookResponseDto>{
        return this.booksService.create(CreateBookDto)
    }
}
