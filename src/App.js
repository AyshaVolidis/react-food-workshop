import { useState } from "react";
import { PriceFilter } from "./Components/PriceFilter";
import { DishList } from "./Components/DishList";
import { CategoryFilter } from "./Components/CategoryFilter";

// const categories = [
//   "all",
//   "burger",
//   "hot dog",
//   "sandwich",
//   "fries",
//   "topping",
//   "drink",
//   "extra",
// ];

function App() {
  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(9);
  const [categorySelected, setCategorySelected] = useState("all");

  const minHandler = (e) => setMinPrice(e.target.value);
  const maxHandler = (e) => setMaxPrice(e.target.value);
  const categoryHandler=(e) => setCategorySelected(e.target.value);
  return (
    <main>
      <section className="filters">
        <h1>Burger Place</h1>
        <h2>Filters</h2>
        <fieldset>
          <legend>Price</legend>
          <PriceFilter name="minPrice" value={minPrice} handler={minHandler} />
          <PriceFilter name="maxPrice" value={maxPrice} handler={maxHandler} />
        </fieldset>
        <CategoryFilter categorySelected={categorySelected} categoryHandler={categoryHandler}/>
      </section>

      <DishList minPrice={minPrice} maxPrice={maxPrice} category={categorySelected} />
    </main>
  );
}

export default App;
