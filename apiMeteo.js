
async function fetchJson(url) {
  const response = await fetch(url);


  if (!response.ok) {
    throw new Error(`HTTP_ERROR:${response.status}`);
  }
  return await response.json();
}


export async function getMeteo(ville) {
    const url =`https://geocoding-api.open-meteo.com/v1/search?name=${ville}&count=1&language=fr&countryCode=MA`;
    const data =await fetchJson(url);

    if(!data.results || data.results.length === 0) {
        throw new Error ("ville introuvable");
    }
     console.log(data.results[0])
    return data.results[0];   
}


async function getWeather(latitude, longitude) {
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,wind_speed_10m,precipitation&timezone=auto`;

  const data = await fetchJson(url);

  if (!data.current) {
    throw new Error("NO_WEATHER_DATA");
  }
  return data.current;
}
function afficherDonnes (e)




