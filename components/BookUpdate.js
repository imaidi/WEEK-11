import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";

export default function BookUpdate() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [book, setBook] = useState({});

  useEffect(() => {
    axios.get(`http://localhost:5000/getbook/${id}`)
      .then(res => setBook(res.data))
      .catch(err => console.log(err));
  }, [id]);

  const updateBook = e => {
    e.preventDefault();
    axios.post(`http://localhost:5000/updatebook/${id}`, book)
      .then(() => navigate("/books"));
  };

  return (
    <form onSubmit={updateBook}>
      <h4>Update Book</h4>
      <input className="form-control mb-2"
        name="booktitle"
        value={book.booktitle || ""}
        onChange={e => setBook({...book, booktitle:e.target.value})}
      />
      <button className="btn btn-success">Update</button>
    </form>
  );
}
