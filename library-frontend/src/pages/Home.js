import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import api from "../api";

const Home = () => {
  const [books, setBooks] = useState([]);
  const [msg, setMsg]     = useState("");

  const load = async () => {
    try {
      const res = await api.get("books/");
      setBooks(res.data);
    } catch {
      setMsg("Failed to load books");
    }
  };

  useEffect(() => { load(); }, []);

  const handleBorrow = async (book) => {
    if (book.status !== "Available") return;
    setMsg("");
    try {
      const res = await api.patch(`books/${book.id}/`, { status: "Borrowed" });
      setBooks((prev) => prev.map((b) => (b.id === book.id ? res.data : b)));
      setMsg(`Borrowed: ${book.title}`);
    } catch {
      setMsg("Borrow failed");
    }
  };

  return (
    <div>
      <Navbar />
      <div className="page-wrapper">
        <div style={{ width: "100%", maxWidth: "800px", backgroundColor: "rgba(255,255,255,0.85)", padding: "20px", borderRadius: "10px" }}>
          <h3 className="mb-3 text-center">Available Books</h3>
          {msg && <div className="alert alert-info py-2">{msg}</div>}

          <div className="table-responsive">
            <table className="table table-bordered table-striped">
              <thead className="table-dark">
                <tr>
                  <th>ID</th>
                  <th>Title</th>
                  <th>Author</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {books.length === 0 ? (
                  <tr><td colSpan="5" className="text-center">No books</td></tr>
                ) : (
                  books.map((book) => (
                    <tr key={book.id}>
                      <td>{book.id}</td>
                      <td>{book.title}</td>
                      <td>{book.author}</td>
                      <td>{book.status}</td>
                      <td>
                        {book.status === "Available" ? (
                          <button className="btn btn-sm btn-primary" onClick={() => handleBorrow(book)}>
                            Borrow
                          </button>
                        ) : (
                          <span className="badge bg-danger">Borrowed</span>
                        )}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Home;
