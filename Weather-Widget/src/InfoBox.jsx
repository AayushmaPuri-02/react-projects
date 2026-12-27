import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import "./SearchBox.css"
import {getWeatherImage} from './helper.js';

export default function InfoBox({info , link}) {
    let initialUrl = "https://images.unsplash.com/photo-1603437873662-dc1f44901825?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wxMTc3MDE5fDB8MXxzZWFyY2h8MXx8Y2xvdWR5fGVufDB8fHx8MTc5ODM2MTI5OXww&ixlib=rb-4.1.0&q=80&w=1080";
    console.log("info ", info);
    return (
        <div className="Info-Box">
            
            <Card sx={{ maxWidth: 400 }}>
                <CardMedia
                    sx={{ height: 300 }}
                    image={link || initialUrl}
                    title={info.desc}
                />
                <CardContent>
                    <Typography gutterBottom variant="h5" component="div">
                        {info.city}, {info.country}
                    </Typography>
                    <Typography variant="body2" component="div" sx={{ color: 'text.secondary' }}>
                        <p>Temperature: {info.temp}&deg;C</p>
                        <p>Humidity: {info.humidity}%</p>
                        <p>Min Temp: {info.tempMin}&deg;C</p>
                        <p>Max Temp: {info.tempMax}&deg;C</p>
                        <p>
                            The weather can be described as <i>{info.desc}</i> and feels like {info.feelsLike}&deg;C
                        </p>
                    </Typography>
                </CardContent>
            </Card>
        </div>
    );
}
