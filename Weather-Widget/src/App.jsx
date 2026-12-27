import { useState } from 'react'


import WeatherApp from './WeatherApp.jsx';
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div style={{textAlign : "center"}}>
        {/* <SearchBox></SearchBox> */}
        <WeatherApp></WeatherApp>  
      
      </div>
      
    </>
  )
}

export default App
