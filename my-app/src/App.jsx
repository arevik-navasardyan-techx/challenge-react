import { useReducer } from "react";
import Canvas from "./components/canvas/Canvas";
import Controls from "./components/controls/Controls";
import { Reducer, initialState, ADD_POINT } from "./hooks/Reducer";
import "./App.css";

export default function App() {
  const [state, dispatch] = useReducer(Reducer, initialState);
  const currentPoints = state.history[state.history.length - 1];

  const handleCanvasClick = (e) => {
    const element = e.target.getBoundingClientRect();
    const x = e.clientX - element.left;
    const y = e.clientY - element.top;
    const color = `hsl(${Math.random() * 360}, 100%, 50%)`;

    dispatch({ type: ADD_POINT, payload: { x, y, color } });
  };

  return (
    <div className="app">
      <h1 className="title">Simple Drawing App</h1>
      <p>
        Click anywhere on the canvas below to add points. Use the undo/redo
        buttons to navigate through your drawing history.
      </p>
      <Controls state={state} dispatch={dispatch} />
      <Canvas points={currentPoints} onClick={handleCanvasClick} />
      <p>Points on canvas: {currentPoints.length}</p>
      <p>History states: {state.history.length}</p>
      <p>Future states: {state.future.length}</p>
    </div>
  );
}
