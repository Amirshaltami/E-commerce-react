import React from "react";
import { books } from "../data";
import Book from "./Book"; // Use "./ui/Book" if Book.jsx is inside a ui folder

const Discounted = () => {
  return (
    <section id="recent">
      <div className="container">
        <div className="row">
          <h2 className="section__title">
            Discount <span className="purple">Books</span>
          </h2>
          <div className="books">
            {books
              // Keep only books that have a sale price
              .filter((book) => book.salePrice > 0)
              // Grab the first 8 discounted books
              .slice(0, 8)
              // Render a Book card for each one
              .map((book) => (
                <Book book={book} key={book.id} />
              ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Discounted;