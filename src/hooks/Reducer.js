export const ADD_POINT = "ADD_POINT";
export const UNDO = "UNDO";
export const REDO = "REDO";

// const [state, dispatch] = useReducer(Reducer, initialState);
// dispatch({ type: "ADD_POINT", payload: someData });

export const initialState = {
  history: [[]],
  future: [],
};

export function Reducer(state, action) {
  switch (action.type) {
    case ADD_POINT: {
      const newPoint = action.payload;
      const current = state.history[state.history.length - 1];
      const newHistory = [...state.history, [...current, newPoint]];

      return {
        history: newHistory,
        future: [],
      };
    }

    case UNDO: {
      if (state.history.length <= 1) return state;
      const newFuture = [
        state.history[state.history.length - 1],
        ...state.future,
      ];
      const newHistory = state.history.slice(0, -1);

      return {
        history: newHistory,
        future: newFuture,
      };
    }

    case REDO: {
      if (state.future.length === 0) return state;
      const [restored, ...remainingFuture] = state.future;
      const newHistory = [...state.history, restored];

      return {
        history: newHistory,
        future: remainingFuture,
      };
    }

    default:
      return state;
  }
}
