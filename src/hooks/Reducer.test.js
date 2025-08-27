import { Reducer, initialState, ADD_POINT, UNDO, REDO } from "./Reducer";

describe("Reducer", () => {
  test("returns the same state for unknown action", () => {
    const state = initialState;
    const newState = Reducer(state, { type: "UNKNOWN" });
    expect(newState).toEqual(state);
  });

  test("ADD_POINT adds a point to history and clears future", () => {
    const state = {
      history: [[]],
      future: [{ x: 0, y: 0, color: "red" }],
    };
    const point = { x: 10, y: 20, color: "blue" };
    const newState = Reducer(state, { type: ADD_POINT, payload: point });

    expect(newState.history.length).toBe(2);
    expect(newState.history[1]).toContain(point);
    expect(newState.future).toEqual([]);
  });

  test("UNDO removes last point and last history and adds it to future", () => {
    const point1 = { x: 1, y: 2, color: "red" };
    const point2 = { x: 3, y: 4, color: "blue" };
    const state = {
      history: [[point1], [point1, point2]],
      future: [],
    };

    const newState = Reducer(state, { type: UNDO });

    expect(newState.history.length).toBe(1);
    expect(newState.future.length).toBe(1);
    expect(newState.future[0]).toEqual([point1, point2]);
  });

  test("UNDO does nothing if history has only one state", () => {
    const state = { history: [[]], future: [] };
    const newState = Reducer(state, { type: UNDO });
    expect(newState).toEqual(state);
  });

  test("REDO restores last state from future to history", () => {
    const point1 = { x: 1, y: 2, color: "red" };
    const point2 = { x: 3, y: 4, color: "blue" };
    const state = {
      history: [[point1]],
      future: [[point1, point2]],
    };

    const newState = Reducer(state, { type: REDO });

    expect(newState.history.length).toBe(2);
    expect(newState.history[1]).toEqual([point1, point2]);
    expect(newState.future.length).toBe(0);
  });

  test("REDO does nothing if future is empty", () => {
    const state = { history: [[{ x: 0, y: 0 }]], future: [] };
    const newState = Reducer(state, { type: REDO });
    expect(newState).toEqual(state);
  });
});
