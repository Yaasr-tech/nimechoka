import React, { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import axios from "axios";

const Books = () => {
  const [books, setBooks] = useState([]);

  useEffect(() => {
    const fetchBooks = async () => {
      const token = localStorage.getItem("token");
      const res = await axios.get("http://127.0.0.1:8000/library/books/", {
        headers: { Authorization: `Token ${token}` },
      });
      setBooks(res.data);
    };
    fetchBooks();
  }, []);

  return (
    <div>
      <Navbar />
      <div className="page-wrapper">
        <div style={{ width: "100%", maxWidth: "800px", backgroundColor: "rgba(255,255,255,0.85)", padding: "20px", borderRadius: "10px" }}>
          <h3 className="mb-3 text-center">Books</h3>
          <table className="table table-bordered table-striped">
            <thead className="table-dark">
              <tr>
                <th>ID</th>
                <th>Title</th>
                <th>Author</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {books.map((book) => (
                <tr key={book.id}>
                  <td>{book.id}</td>
                  <td>{book.title}</td>
                  <td>{book.author}</td>
                  <td>{book.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Books;
