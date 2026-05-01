"use client";

import React, { useState } from "react";
import Layout from "./layout";
import { ListBooks } from "@/const/bookList";
import { Button } from "@/components/_ui/atoms/buttons";
import Tabledata from "./components/tabledata";
import Form from "./components/form";
import { openModal } from "@/components/_ui/modals";

export default function Latihan3() {
  const [books, setBooks] = useState(ListBooks);

  const handleaddBook = (newBook) => {
    console.log("New book added:", newBook);
    setBooks((prevBooks) => [...prevBooks, newBook]);
  };

  const handleDeleteBook = (id) => {
    if (confirm("Are you sure you want to delete this book?")) {
      setBooks((prevBooks) => prevBooks.filter((book) => book.id !== id));
    }
  };

  return (
    <Layout>
      <div className="d-flex align-items-center justify-content-between mb-3">
        <h3>
          <i className="bi bi-book"></i>
          <span className="fw-bold ms-1">List of Books</span>
        </h3>
        <Button
          className="d-flex align-items-center gap-2 btn-primary btn-sm px-3"
          onClick={() =>
            openModal({
              message: <Form onSubmit={handleaddBook} />,
              size: "xl",
            })
          }
        >
          <i className="bi bi-plus-circle"></i>
          Add New Book
        </Button>
      </div>
      <div>
        <Tabledata books={books} onDelete={handleDeleteBook} />
      </div>
    </Layout>
  );
}
