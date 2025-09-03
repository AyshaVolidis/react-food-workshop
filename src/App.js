import { createContext, useState,useReducer, act } from "react";
import { PriceFilter } from "./Components/PriceFilter";
import { DishList } from "./Components/DishList";
import { CategoryFilter } from "./Components/CategoryFilter";

export const FilterData=createContext()
function reducer(state, action) {
  if (action.type === "minimize") return { ...state, minPrice: action.payload };
  else if (action.type === "maximize")
    return { ...state, maxPrice: action.payload };
  else if(action.type==="changeCategory")
    return {...state,category:action.payload}
  else return state
}


function App() {
  const [state, dispatch] = useReducer(reducer, {minPrice:0,maxPrice:9,category:"all"});
  return (
    <FilterData.Provider value={{state,dispatch}}>
      <main>
        <section className="filters">
          <h1>Burger Place</h1>
          <h2>Filters</h2>
          <fieldset>
            <legend>Price</legend>
            <PriceFilter />
          </fieldset>
          <CategoryFilter/>
        </section>

        <DishList />
      </main>
    </FilterData.Provider>
  );
}

export default App;
