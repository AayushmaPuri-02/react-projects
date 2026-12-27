import { useState } from 'react'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Info from './components/Info.jsx'
import About from './components/About.jsx'
import Interests from './components/Interests.jsx'
import Footer from './components/Footer.jsx'
import Practice from './Practice.jsx'
import Gallery from './Gallery.jsx'
import TodoList from './TodoList.jsx'
import Lottery from './Lottery.jsx'
import Form from './Form.jsx'
import Commentform from './Commentform.jsx'
import Comment from './Comment.jsx'


function App() {
  let winCondition = (ticket)=>{
    return ticket.every((num)=> num === ticket[0]);
  }
  return (
    <div className='head'>
    <div className="main">
     
      {/* <Info/>
      <About/>
      <Interests/>
      <Footer/>
      <Practice></Practice> */}
      {/* <Gallery></Gallery> */}
      {/* <TodoList/> */}
      {/* <Lottery n={5} winningSum={15}></Lottery> */}
       {/* <Lottery n={3} winCondition={winCondition}></Lottery> */}
       {/* <Form></Form> */}
       <Comment></Comment>
       
    </div>
    
    </div>
  )
}


export default App
