package com.example.bookapi.config;

import com.example.bookapi.model.Book;
import com.example.bookapi.repository.BookRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class DataLoader {

  @Bean
  CommandLineRunner seedBooks(BookRepository repository) {
    return args -> {
      if (repository.count() == 0) {
        Book gatsby = new Book();
        gatsby.setTitle("The Great Gatsby");
        gatsby.setAuthor("F. Scott Fitzgerald");
        gatsby.setPublishedYear(1925);
        repository.save(gatsby);

        Book orwell = new Book();
        orwell.setTitle("1984");
        orwell.setAuthor("George Orwell");
        orwell.setPublishedYear(1949);
        repository.save(orwell);

        Book lee = new Book();
        lee.setTitle("To Kill a Mockingbird");
        lee.setAuthor("Harper Lee");
        lee.setPublishedYear(1960);
        repository.save(lee);
      }
    };
  }
}
