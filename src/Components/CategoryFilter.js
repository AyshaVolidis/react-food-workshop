
export function CategoryFilter({categorySelected,categoryHandler}) {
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
              checked={category===categorySelected}
              onChange={categoryHandler}
            />
            {category}
          </label>
        ))}
      </form>
    </fieldset>
  );
}
