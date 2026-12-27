import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import SearchIcon from '@mui/icons-material/Search';
import "./SearchBox.css";
import { useState } from 'react';


export default function SearchBox({updateInfo}) {
    let [city, setCity] = useState("");
    let [error, setError] = useState(false)
    const API_URI = import.meta.env.VITE_WEATHER_API_URL;
    const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;

    let getWeatherInfo = async (cityName) => {
            let response = await fetch(`${API_URI}?q=${encodeURIComponent(cityName)}&appid=${API_KEY}&units=metric`);
            let jsonResponse = await response.json();
            console.log("waterhr api", jsonResponse);
            if (!response.ok) {
            throw new Error(jsonResponse.message || "City not found");
        }
            let result ={
                city: city,
                temp : jsonResponse.main.temp,
                feelsLike : jsonResponse.main.feels_like,
                tempMax  :jsonResponse.main.temp_max,
                tempMin : jsonResponse.main.temp_min,
                desc : jsonResponse.weather[0].description,
                humidity :  jsonResponse.main.humidity,
                country : jsonResponse.sys.country
            }
            console.log("result" , result);
            return result;

       
    };

    let handleChange = (e) => {
        setCity(e.target.value);
        if (error) setError(false);
    };

    let handleSubmit = async (e) => {
        e.preventDefault();
        if (!city.trim()) return;
        try {
            setError(false);
            let info = await getWeatherInfo(city.trim());
            await updateInfo(info);
            setCity("");
        } catch (err) {
            setError(true);
        }
    };

    return (
        <div className='SearchBox'>
            <form onSubmit={handleSubmit}>
                <div className="formInfo">
                     <TextField 
                    id="city" 
                    label="City Name" 
                    variant="outlined" 
                    className="city-name" 
                    value={city} 
                    onChange={handleChange} 
                />
                <Button 
                    variant="contained" 
                    endIcon={<SearchIcon />} 
                    type='submit' 
                    sx={{ height: '36px', py: 0.5 }}
                >
                    Search
                </Button>
                </div>
                {/* <button onClick={getWeatherImage("cloudy")}>get image</button> */}
                {error && <p style={{color : "red"}}>NO such place foind</p>}
            </form>
        </div>
    );
}
