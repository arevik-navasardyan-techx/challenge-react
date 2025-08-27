import { UNDO, REDO } from "../../hooks/Reducer";
import "./Controls.css";

export default function Controls({ state, dispatch }) {
  return (
    <div className="controls">
      <button
        className="btn"
        onClick={() => dispatch({ type: UNDO })}
        disabled={state.history.length <= 1}
      >
        Undo ({state.history.length - 1})
      </button>
      <button
        className="btn"
        onClick={() => dispatch({ type: REDO })}
        disabled={state.future.length === 0}
      >
        Redo ({state.future.length})
      </button>
    </div>
  );
}
