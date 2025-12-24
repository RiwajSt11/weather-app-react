import { useState, useEffect } from "react";
import Display from "./Components/Display";
import Button from "./Components/Button";
import { fetchData } from "./services/weatherService";

function App() {
  const [data, setData] = useState();
  const [city, setCity] = useState("Kathmandu");
  useEffect(() => {
    async function loadWeather() {
      const result = await fetchData(city);
      setData(result);
    }
    loadWeather();
  }, []);
  return (
    <>
      <Display data={data}>
        <Button setData={setData} city={city} setCity={setCity} />
      </Display>
    </>
  );
}
export default App;
