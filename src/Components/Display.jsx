import Button from "./Button";

const Display = ({ data, children }) => {
  if (!data) return <p>Loading...</p>;

  return (
    <>
      <div className="weather-container">
        <div className="date-container">
          <p className="date">{new Date().toDateString()}</p>
        </div>
        {children}
        <div className="image-container">
          <img
            className="image"
            alt="weather-image"
            src={`https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`}
          />
        </div>
        <div className="weather-main">
          <p className="temperature">{Math.round(data.main.temp)}°C</p>
          <p className="weather-condition">{data.weather[0].main}</p>
          <p className="description">{data.weather[0].description}</p>
          <h1 className="city-name">{data.name}</h1>
        </div>
        <div className="details-container">
          <div className="detail">
            <div className="icon">🌡</div>
            <span className="detail-val" id="pressure">
              {data.main.pressure} hPa
            </span>
            <span className="detail-title">Pressure</span>
          </div>
          <div className="detail">
            <div className="icon">💧</div>
            <span className="detail-val" id="humidity">
              {data.main.humidity}%
            </span>
            <span className="detail-title">Humidity</span>
          </div>
          <div className="detail">
            <div className="icon">💨</div>
            <span className="detail-val" id="windspeed">
              {data.wind.speed} m/s
            </span>
            <span className="detail-title">Wind Speed</span>
          </div>
          <div className="detail">
            <div className="icon">🧭</div>
            <span className="detail-val" id="winddirection">
              {data.wind.deg}°
            </span>
            <span className="detail-title">Direction</span>
          </div>
        </div>
        <div className="copyright">
          <p>Copyright © Riwaj Shrestha, 2614196</p>
        </div>
      </div>
    </>
  );
};

export default Display;
