import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addFeedback, updateFeedback, clearEditData } from "../feature/todoSlice";

const Form = () => {
  const dispatch = useDispatch();
  const editData = useSelector((state) => state.feedback.editData);

  const [rating, setRating] = useState("");
  const [text, setText] = useState("");

  // Load values when editing
  useEffect(() => {
    if (editData) {
      setRating(editData.rating);
      setText(editData.text);
    }
  }, [editData]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!rating || !text) {
      alert("All fields are required!");
      return;
    }

    if (editData) {
      dispatch(updateFeedback({ id: editData.id, rating, text }));
    } else {
      dispatch(addFeedback({ rating, text }));
    }

    setRating("");
    setText("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="p-4 bg-white shadow-md rounded-lg mb-6 m-12 border border-gray-400"
    >
      <div className="mb-3">
        <select
          className="w-full border px-3 py-2 rounded-md"
          value={rating}
          onChange={(e) => setRating(e.target.value)}
        >
          <option value="">Select Rating</option>
          <option value="1">⭐ 1</option>
          <option value="2">⭐⭐ 2</option>
          <option value="3">⭐⭐⭐ 3</option>
          <option value="4">⭐⭐⭐⭐ 4</option>
          <option value="5">⭐⭐⭐⭐⭐ 5</option>
        </select>
      </div>

      <div className="mb-3">
        <textarea
          placeholder="Enter Feedback"
          className="w-full border px-3 py-2 rounded-md"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
      </div>

      <button
        type="submit"
        className="bg-blue-500 text-white px-4 py-2 rounded-md mr-2"
      >
        {editData ? "Update Feedback" : "Add Feedback"}
      </button>

      {editData && (
        <button
          type="button"
          onClick={() => dispatch(clearEditData())}
          className="bg-gray-500 text-white px-4 py-2 rounded-md"
        >
          Cancel
        </button>
      )}
    </form>
  );
};

export default Form;
