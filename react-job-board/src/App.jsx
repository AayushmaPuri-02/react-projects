import { useState } from 'react'
import Header from './Header'
import Footer from './Footer'
import Hero from './Hero'
import JobList from './JobList'
import {jobsData} from './data'

function App() {
  return (
    <>
     <Header list={jobsData}></Header>
     {/* //<Hero></Hero> */}
     <JobList list={jobsData}></JobList>
     <Footer></Footer>
    </>
  )
}

export default App
