
export function PriceFilter({name,value,handler}) {

  return (
    <label>
      {name}
      <input
        type="range"
        min={0}
        max={9}
        value={value}
        onChange={handler}
        name={name}
      />
    </label>
  );
}
