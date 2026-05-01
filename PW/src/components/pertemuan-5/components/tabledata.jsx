import React, { useState, useMemo } from "react";
import { Cards } from "@/components/_ui/cards";
import { Button } from "@/components/_ui/atoms/buttons";
import { SearchInput } from "@/components/_ui/datatables";
import { NoRecordFound } from "@/components/_ui/datatables";
import { ModalResponse, openModal } from "@/components/_ui/modals";
import { Spinners } from "@/components/_ui/loading";
import Form from "./form";

export default function Tabledata({ books, onDelete }) {
  const [search, setSearch] = useState("");
  const resultBooks = useMemo(() => {
    let data = books;
    if (search) {
      data = data.filter((book) => {
        return Object.keys(book).some((key) => {
          try {
            const value = book[key];
            return (
              value != null &&
              String(value).toLowerCase().includes(search.toLowerCase())
            );
          } catch (error) {
            return false;
          }
        });
      });
    }
    return data;
  }, [books, search]);
  return (
    <Cards>
      <Cards.Header>
        <div className="w-50">
          <SearchInput
            keyword={search}
            onAction={(event) => setSearch(event.target.value)}
          />
        </div>
        <div>
          <span className="fw-bold">Total: {resultBooks.length}</span>
        </div>
      </Cards.Header>
      <Cards.Body className={`px-0 pb-0`}>
        {/* mobile screen */}
        <div className="d-block d-lg-none px-3">
          {resultBooks.map((book, index) => (
            <div
              key={index}
              className="card mb-4 border-0 shadow-sm overflow-hidden"
            >
              <div
                style={{
                  width: "100%",
                  height: "250px",
                  backgroundColor: "#f8f9fa",
                }}
              >
                <img
                  src={
                    book?.img
                      ? typeof book.img === "string"
                        ? `/assets/books/${book.img}`
                        : URL.createObjectURL(book.img)
                      : "/image_icon.png"
                  }
                  alt={book?.title}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "contain",
                  }}
                />
              </div>

              <div className="card-body p-3">
                <h4 className="fw-bold text-center mb-3">{book?.title}</h4>
                <div className="d-flex align-items-center mb-3">
                  <i className="bi bi-person-circle text-secondary me-2"></i>
                  <span className="text-secondary opacity-75 fw-medium small">
                    {book?.author}
                  </span>
                </div>

                <div className="d-flex justify-content-between align-items-center mb-4">
                  <div>
                    {book?.is_free === false && (
                      <span
                        className="badge bg-danger text-white fw-bold px-3 py-2"
                        style={{ fontSize: "0.75rem" }}
                      >
                        SUBSCRIBES
                      </span>
                    )}
                  </div>
                  <div className="d-flex gap-3">
                    <span className="small fw-bold">
                      <i className="bi bi-star-fill text-warning me-1"></i>
                      {book?.rating || 0}
                    </span>
                    <span className="small fw-bold">
                      <i className="bi bi-eye text-info me-1"></i>
                      {book?.views || 0}
                    </span>
                  </div>
                </div>

                <div className="d-flex justify-content-center gap-2 border-top pt-3">
                  <Button
                    outline
                    className="btn-warning flex-fill d-flex align-items-center justify-content-center gap-2"
                  >
                    <i className="bi bi-pencil"></i>
                  </Button>
                  <Button
                    outline
                    className="btn-danger flex-fill d-flex align-items-center justify-content-center gap-2"
                    onClick={() => onDelete(book.id)}
                  >
                    <i className="bi bi-trash"></i>
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* large screen */}
        <div className="table-responsive d-none d-lg-block">
          <table className="table table-hover">
            <thead>
              <tr className="text-start fw-bold text-uppercase gs-0">
                <th className="text-secondary fs-6 false">No</th>
                <th className="text-secondary fs-6 cursor-pointer">Title</th>
                <th className="text-secondary fs-6 cursor-pointer">Author</th>
                <th className="text-secondary fs-6 false">Rate/View</th>
                <th className="text-secondary fs-6 cursor-pointer">
                  Subscribe
                </th>
                <th className="text-secondary fs-6 false"></th>
              </tr>
            </thead>
            <tbody>
              {resultBooks.map((book, index) => (
                <tr key={book.id || index}>
                  <td>{index + 1}</td>
                  <td>
                    <div className="d-flex align-items-center">
                      <img
                        src={`/assets/books/${book?.images || `/image_icon.png`}`}
                        alt={book?.title || ""}
                        style={{ width: 50, height: 50 }}
                      />
                      <div className="ms-1">
                        <span className="fw-bold d-block">
                          {book?.title || ""}
                        </span>
                        <span className="ms-1 fs-6">
                          {book?.sinopsis.slice(0, 30)}...
                        </span>
                      </div>
                    </div>
                  </td>
                  <td>{book?.author || ""}</td>
                  <td>
                    <div className="d-flex">
                      <div className="me-3">
                        <i className="bi bi-star-fill text-warning"></i>
                        <span className="text-dark ms-1">
                          {book?.rating || 0}
                        </span>
                      </div>
                      <div className="me-3">
                        <i className="bi bi-eye text-info"></i>
                        <span className="text-dark ms-1">
                          {book?.views || 0}
                        </span>
                      </div>
                    </div>
                  </td>
                  <td>
                    <span className="badge bg-secondary">
                      {book?.is_free ? "Yes" : "No"}
                    </span>
                  </td>
                  <td>
                    <Button
                      outline
                      className="btn-sm me-2 btn-warning"
                      title="Edit"
                    >
                      <i className="bi bi-pencil"></i>
                    </Button>
                    <Button
                      outline
                      className="btn-sm btn-danger"
                      onClick={() => onDelete(book.id)}
                    >
                      <i className="bi bi-trash"></i>
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Cards.Body>
    </Cards>
  );
}
