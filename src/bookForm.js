import { useState } from "react";
import { useDispatch } from "react-redux";
import { addBook } from "./store";

const BookForm = () => {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [isbn, setIsbn] = useState("");

  const dispatch = useDispatch();  // ✅ inside component

  const handleSubmit = (e) => {
    e.preventDefault();

    dispatch(addBook({ title, author, isbn }));

    setTitle("");
    setAuthor("");
    setIsbn("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <input
        placeholder="Author"
        value={author}
        onChange={(e) => setAuthor(e.target.value)}
      />
      <input
        placeholder="ISBN"
        value={isbn}
        onChange={(e) => setIsbn(e.target.value)}
      />
      <button type="submit">Add Book</button>
    </form>
  );
};

export default BookForm;