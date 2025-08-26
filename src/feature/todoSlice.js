import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  feedbacks: [{ id: 1, rating: "1", text: "Sample Feedback" }],
  editData: null, // <-- store the feedback being edited
};

const feedbackSlice = createSlice({
  name: "feedback",
  initialState,
  reducers: {
    addFeedback: (state, action) => {
      const newId =
        state.feedbacks.length > 0
          ? state.feedbacks[state.feedbacks.length - 1].id + 1
          : 1;
      state.feedbacks.push({
        id: newId,
        rating: action.payload.rating,
        text: action.payload.text,
      });
    },
    updateFeedback: (state, action) => {
      const { id, rating, text } = action.payload;
      const existing = state.feedbacks.find((f) => f.id === id);
      if (existing) {
        existing.rating = rating;
        existing.text = text;
      }
      state.editData = null; // reset edit mode after update
    },
    deleteFeedback: (state, action) => {
      state.feedbacks = state.feedbacks.filter((f) => f.id !== action.payload);
    },
    setEditData: (state, action) => {
      state.editData = action.payload; // set selected feedback for editing
    },
    clearEditData: (state) => {
      state.editData = null; // clear edit mode
    },
  },
});

export const {
  addFeedback,
  updateFeedback,
  deleteFeedback,
  setEditData,
  clearEditData,
} = feedbackSlice.actions;

export default feedbackSlice.reducer;
