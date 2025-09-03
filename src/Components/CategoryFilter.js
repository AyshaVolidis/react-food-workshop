import { useContext } from "react";
import { FilterData } from "../App";
export function CategoryFilter({categorySelected,categoryHandler}) {
  const {state,dispatch}=useContext(FilterData)
    const categories = [
    "all",
    "burger",
    "hot dog",
    "sandwich",
    "fries",
    "topping",
    "drink",
    "extra",
    ];
  return (
    <fieldset>
      <legend>Categories</legend>
      <form>
        {categories.map((category) => (
          <label>
            <input
              type="radio"
              name="category"
              value={category}
              checked={category===state.category}
              onChange={(e)=>{dispatch({type:"changeCategory",payload:e.target.value})}}
            />
            {category}
          </label>
        ))}
      </form>
    </fieldset>
  );
}
