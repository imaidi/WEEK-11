import React, { useState } from "react";
import axios from "axios";

export default function AddBook() {
  const [book, setBook] = useState({
    booktitle: "",
    author: "",
    Topic: "",
    formate: "",
    PubYear: 2000
  });

  const handleChange = e => {
    setBook({ ...book, [e.target.name]: e.target.value });
  };

  const submitBook = e => {
    e.preventDefault();
    axios.post("http://localhost:5000/addbooks", book)
      .then(() => alert("Book Added"))
      .catch(err => console.log(err));
  };

  return (
    <form onSubmit={submitBook}>
      <h4>Add Book</h4>

      <input className="form-control mb-2"
        name="booktitle"
        placeholder="Book Title"
        onChange={handleChange}
      />

      <input className="form-control mb-2"
        name="author"
        placeholder="Author"
        onChange={handleChange}
      />

      <select className="form-control mb-2"
        name="Topic"
        onChange={handleChange}>
        <option value="">Select Topic</option>
        <option value="CS">CS</option>
        <option value="AI">AI</option>
        <option value="Programming">Programming</option>
      </select>

      <div className="mb-2">
        <input type="radio" name="formate" value="Hard Copy" onChange={handleChange}/> Hard Copy
        <input type="radio" name="formate" value="Electronic Copy" className="ms-3" onChange={handleChange}/> Electronic Copy
      </div>

      <input type="number"
        className="form-control mb-2"
        name="PubYear"
        onChange={handleChange}
      />

      <button className="btn btn-primary">Add Book</button>
    </form>
  );
}
