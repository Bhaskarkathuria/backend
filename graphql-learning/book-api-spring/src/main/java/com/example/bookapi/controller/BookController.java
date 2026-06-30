package com.example.bookapi.controller;

import com.example.bookapi.dto.CreateBookInput;
import com.example.bookapi.dto.UpdateBookInput;
import com.example.bookapi.model.Book;
import com.example.bookapi.service.BookService;
import java.util.List;
import java.util.NoSuchElementException;
import org.springframework.graphql.data.method.annotation.Argument;
import org.springframework.graphql.data.method.annotation.MutationMapping;
import org.springframework.graphql.data.method.annotation.QueryMapping;
import org.springframework.stereotype.Controller;

@Controller
public class BookController {

  private final BookService bookService;

  public BookController(BookService bookService) {
    this.bookService = bookService;
  }

  @QueryMapping
  public List<Book> books() {
    return bookService.findAll();
  }

  @QueryMapping
  public Book book(@Argument Long id) {
    return bookService.findById(id);
  }

  @MutationMapping
  public Book createBook(@Argument CreateBookInput input) {
    return bookService.create(input);
  }

  @MutationMapping
  public Book updateBook(@Argument Long id, @Argument UpdateBookInput input) {
    try {
      return bookService.update(id, input);
    } catch (NoSuchElementException ex) {
      throw new IllegalArgumentException(ex.getMessage());
    }
  }

  @MutationMapping
  public boolean deleteBook(@Argument Long id) {
    try {
      return bookService.delete(id);
    } catch (NoSuchElementException ex) {
      throw new IllegalArgumentException(ex.getMessage());
    }
  }
}
