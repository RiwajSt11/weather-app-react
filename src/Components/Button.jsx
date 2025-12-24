import React, { useEffect, useState } from "react";
import { fetchData } from "../services/weatherService";

const Button = ({ setData, city, setCity }) => {
  useEffect(() => {
    setCity("");
  }, []);
  async function loadWeather() {
    if (city.trim()) {
      const result = await fetchData(city);
      setData(result);
    } else {
      alert("Enter a city name");
    }
  }
  function handleInputCity(event) {
    setCity(event.target.value);
  }
  return (
    <>
      <div className="search-container">
        <input
          className="search"
          value={city}
          onChange={handleInputCity}
          placeholder="Enter city name...."
        />
        <button onClick={loadWeather} className="search-btn" type="submit">
          <i className="fa fa-search"></i>
        </button>
      </div>
    </>
  );
};

export default Button;
