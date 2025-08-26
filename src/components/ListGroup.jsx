import React from "react";
import { useSelector } from "react-redux";
import ListItem from "./ListItem";

const ListGroup = () => {
  const feedbacks = useSelector((state) => state.feedback.feedbacks);

  if (!feedbacks || feedbacks.length === 0) {
    return <p className="text-gray-500">No feedback yet</p>;
  }

  return (
    <div>
      {feedbacks.map((feedback) => (
        <ListItem key={feedback.id} feedback={feedback} />
      ))}
    </div>
  );
};

export default ListGroup;
