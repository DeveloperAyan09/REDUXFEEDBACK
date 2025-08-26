import { configureStore } from "@reduxjs/toolkit"
import feedbackReducer from "./todoSlice";

const store = configureStore({
    reducer: {
        feedback: feedbackReducer
    }
})

export default store