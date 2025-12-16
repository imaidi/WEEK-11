import { useEffect } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";

export default function DeleteBook() {
  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    axios.delete(`http://localhost:5000/deletebook/${id}`)
      .then(() => navigate("/books"));
  }, [id, navigate]);

  return null;
}
