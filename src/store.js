import { createStore, applyMiddleware } from "redux";

// ✅ ACTIONS
export const addBook = (book) => ({
  type: "ADD_BOOK",
  payload: book,
});

export const removeBook = (isbn) => ({
  type: "REMOVE_BOOK",
  payload: isbn,
});

// ✅ INITIAL STATE
const initialState = {
  books: [],
};

// ✅ REDUCER
const reducer = (state = initialState, action) => {
  switch (action.type) {
    case "ADD_BOOK":
      return {
        ...state,
        books: [...state.books, action.payload],
      };

    case "REMOVE_BOOK":
      return {
        ...state,
        books: state.books.filter(
          (b) => b.isbn !== action.payload
        ),
      };

    default:
      return state;
  }
};

// ✅ LOGGER MIDDLEWARE
const logger = (store) => (next) => (action) => {
  console.log("Current State:", store.getState());
  console.log("Action:", action);

  const result = next(action);

  console.log("New State:", store.getState());
  return result;
};

// ✅ STORE
const store = createStore(reducer, applyMiddleware(logger));

// ✅ EXPORT DEFAULT STORE
export default store;