import { useContext, useReducer } from "react";
import { FilterData } from "../App";


export function PriceFilter() {
  const { state,dispatch } = useContext(FilterData);
  return (
    <div>
      <label>
        minPrice
        <input
          type="range"
          min={0}
          max={9}
          value={state.minPrice}
          onChange={(e) =>
            dispatch({ type: "minimize", payload: e.target.value })
          }
          name="minPrice"
        />
      </label>

      <label>
        maxPrice
        <input
          type="range"
          min={0}
          max={9}
          value={state.maxPrice}
          onChange={(e) =>
            dispatch({ type: "maximize", payload: e.target.value })
          }
          name="maxPrice"
        />
      </label>
    </div>
  );
}
