import SearchBox from './SearchBox';
import InfoBox from './InfoBox';
import {useState} from "react";
import {getWeatherImage} from './helper.js';


export default function WeatherApp(){
    const [weatherInfo , setWeatherInfo] = useState(
         {
        desc: "overcast clouds",
        feelsLike: 26.32,
        temp: 26.32,
        tempMax: 28.04,
        tempMin: 24.83,
        city: "Sydney",
        country: "AU",
        humidity: 56,
    }
    )
    
    const [link, setLink] = useState("");

    let updateInfo = async (result )=>{
        let newLink = await getWeatherImage(result.desc);
        setLink(newLink);
        setWeatherInfo(result);
    }
     console.log("weatehrinfo",weatherInfo );
    return(
        <>
        <h4 style={{textDecoration : "underline"}}>Your weather app</h4>
        <SearchBox updateInfo={updateInfo}></SearchBox>
        <InfoBox  info={ weatherInfo} link={link}></InfoBox>
        </>
    )
}