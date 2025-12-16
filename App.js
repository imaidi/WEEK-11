import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

import AddBook from "./components/AddBook";
import DisplayBooks from "./components/DisplayBooks";
import BookUpdate from "./components/BookUpdate";
import DeleteBook from "./components/DeleteBook";

export default function App() {
  return (
    <Router>
      <div className="container">
        <h2 className="text-center mt-3">Online Library</h2>

        <nav className="navbar navbar-expand-lg navbar-dark bg-success mb-3">
          <Link to="/" className="navbar-brand ms-3">Add Book</Link>
          <Link to="/books" className="navbar-brand">Display Books</Link>
        </nav>

        <Routes>
          <Route path="/" element={<AddBook />} />
          <Route path="/books" element={<DisplayBooks />} />
          <Route path="/edit/:id" element={<BookUpdate />} />
          <Route path="/delete/:id" element={<DeleteBook />} />
        </Routes>
      </div>
    </Router>
  );
}
