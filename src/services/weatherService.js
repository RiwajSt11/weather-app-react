const apiKey = import.meta.env.VITE_API_KEY;
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?q="
export async function fetchData(city) {
  try{
    const response = await fetch(`${apiUrl}${city}&appid=${apiKey}&units=metric`);
    if(!response.ok){
      alert("City not found")
      return;
    }
    const data = await response.json();
    return data;
  }catch(error){
    console.error(error);
    alert("Failed to fetch data")
  }
}
