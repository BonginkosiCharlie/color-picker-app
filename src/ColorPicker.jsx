import { useState } from "react";

function ColorPicker() {
  const [color, setColor] = useState("#ffffff");

  const handleChange = (event) => {
    setColor(event.target.value);
  };

  return (
    <div className='color-picker-container'>
      <h1>Color Picker</h1>
      <div className='color-picker-display' style={{ backgroundColor: color }}>
        <p>Selected Color: {color}</p>
      </div>
      <label htmlFor='colorInput'>Choose a color: </label>
      <input type='color' value={color} onChange={handleChange} />
    </div>
  );
}

export default ColorPicker;
