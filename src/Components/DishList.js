import dishes from "../data";
import { FilterData } from "../App";
import { useContext } from "react";
export function DishList() {

  const {state}=useContext(FilterData)
  let filteredDishes = dishes.filter(
    (dish) =>
      dish.price >= state.minPrice &&
      dish.price <= state.maxPrice &&
      (state.category === "all" || dish.category === state.category)
  );
  return (
    <section className="dishes">
      <h2>Dishes</h2>
      <ul className="grid">
        {filteredDishes.length !== 0 ? (
          filteredDishes.map((dish) => (
            <li className="card" key={dish.id}>
              <h3>{dish.name}</h3>
              <p>{dish.description}</p>
              <p>${dish.price}.00</p>
            </li>
          ))
        ) : (
          <p className="card">
            <h3>No results found</h3>
          </p>
        )}
      </ul>
    </section>
  );
}
