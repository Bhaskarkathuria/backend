package com.example.bookapi.service;

import com.example.bookapi.dto.CreateBookInput;
import com.example.bookapi.dto.UpdateBookInput;
import com.example.bookapi.model.Book;
import com.example.bookapi.repository.BookRepository;
import java.util.List;
import java.util.NoSuchElementException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class BookService {

  private final BookRepository bookRepository;

  public BookService(BookRepository bookRepository) {
    this.bookRepository = bookRepository;
  }

  public List<Book> findAll() {
    return bookRepository.findAll();
  }

  public Book findById(Long id) {
    return bookRepository.findById(id).orElse(null);
  }

  public Book create(CreateBookInput input) {
    Book book = new Book();
    book.setTitle(input.title());
    book.setAuthor(input.author());
    book.setPublishedYear(input.publishedYear());
    return bookRepository.save(book);
  }

  @Transactional
  public Book update(Long id, UpdateBookInput input) {
    Book book =
        bookRepository
            .findById(id)
            .orElseThrow(() -> new NoSuchElementException("Book with id " + id + " not found"));

    if (input.title() != null) {
      book.setTitle(input.title());
    }
    if (input.author() != null) {
      book.setAuthor(input.author());
    }
    if (input.publishedYear() != null) {
      book.setPublishedYear(input.publishedYear());
    }
    return book;
  }

  public boolean delete(Long id) {
    if (!bookRepository.existsById(id)) {
      throw new NoSuchElementException("Book with id " + id + " not found");
    }
    bookRepository.deleteById(id);
    return true;
  }
}
