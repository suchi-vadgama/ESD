// Section 15 — Build your own useState

// A tiny version of React's useState.
//   const [getCount, setCount] = useState(0, render);
// - getState() returns the current value.
// - setState(next) accepts a value OR an updater function (prev) => next,
//   stores the result, and then calls onChange() — the "hidden code" that
//   redraws the screen.
// - If the new value is the same (Object.is), it does nothing: no onChange.
export function useState(initial, onChange) {
  // Store the current state in a local variable.
  let state = initial;

  // Return the current state.
  function getState() {
    return state;
  }

  // Update the state.
  function setState(next) {
    // Support both direct values and updater functions.
    const newValue =
      typeof next === "function" ? next(state) : next;

    // Skip the update if the value has not changed.
    if (Object.is(state, newValue)) {
      return;
    }

    // Store the new value.
    state = newValue;

    // Notify the UI that the state has changed.
    onChange();
  }

  // Return getter and setter as an array.
  return [getState, setState];
}
