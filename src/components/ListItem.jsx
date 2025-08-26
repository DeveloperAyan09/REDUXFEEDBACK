import React from "react";
import { useDispatch } from "react-redux";
import { deleteFeedback, setEditData } from "../feature/todoSlice";
const ListItem = ({ feedback }) => {
  const dispatch = useDispatch();

  if (!feedback) return null; // 👈 Prevent crash if feedback is undefined

  return (
    <div className="flex justify-between items-center bg-gray-100 p-3 rounded-lg mb-2 border border-gray-400 m-12">
      <div>
        <p className="font-semibold">Rating: {feedback.rating}</p>
        <p>{feedback.text}</p>
      </div>

      <div className="flex gap-2">
        <button
          onClick={() => dispatch(setEditData(feedback))}
          className="bg-yellow-500 text-white px-3 py-1 rounded-md"
        >
          Edit
        </button>
        <button
          onClick={() => dispatch(deleteFeedback(feedback.id))}
          className="bg-red-500 text-white px-3 py-1 rounded-md"
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default ListItem;
