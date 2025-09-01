import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import api from "../api";

const Borrow = () => {
  const [books, setBooks] = useState([]);
  const [msg, setMsg]     = useState("");

  const load = async () => {
    try {
      const res = await api.get("books/");
      setBooks(res.data.filter((b) => b.status === "Borrowed"));
    } catch {
      setMsg("Failed to load borrowed books");
    }
  };

  useEffect(() => { load(); }, []);

  const handleReturn = async (book) => {
    try {
      const res = await api.patch(`books/${book.id}/`, { status: "Available" });
      setBooks((prev) => prev.filter((b) => b.id !== book.id));
      setMsg(`Returned: ${res.data.title}`);
    } catch {
      setMsg("Failed to return");
    }
  };

  return (
    <div>
      <Navbar />
      <div className="page-wrapper">
        <div style={{ width: "100%", maxWidth: "700px", backgroundColor: "rgba(255,255,255,0.85)", padding: "20px", borderRadius: "10px" }}>
          <h3 className="text-center mb-3">Borrowed Books</h3>
          {msg && <div className="alert alert-info py-2">{msg}</div>}

          <div className="table-responsive">
            <table className="table table-bordered table-striped">
              <thead className="table-dark">
                <tr>
                  <th>ID</th>
                  <th>Title</th>
                  <th>Author</th>
                  <th>Return</th>
                </tr>
              </thead>
              <tbody>
                {books.length === 0 ? (
                  <tr><td colSpan="4" className="text-center">No borrowed books</td></tr>
                ) : (
                  books.map((book) => (
                    <tr key={book.id}>
                      <td>{book.id}</td>
                      <td>{book.title}</td>
                      <td>{book.author}</td>
                      <td>
                        <button className="btn btn-sm btn-warning" onClick={() => handleReturn(book)}>
                          Return
                        </button>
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

export default Borrow;
