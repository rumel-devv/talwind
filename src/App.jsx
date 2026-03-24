import { Suspense } from 'react'
import './App.css'
import DaisyNav from './components/DaisyNav/DaisyNav'
import Navbar from './Navbar/Navbar'
import Pricing from './components/PricingOptions/Pricing'
import ResulCharts from './components/ResulCharts/ResulCharts'
import axios from 'axios'
import MarksChart from './components/Markschart/MarksChart'

const pricingpromise = fetch('PricingData.json').then(res => res.json())
const marksPromis = axios.get('MarksChart.json')


function App() {

  return (
    <>
    <header>
       <Navbar></Navbar>
      {/* <DaisyNav></DaisyNav> */}
    </header>
    <main>
   <Suspense fallback={<span className="loading loading-bars loading-xl flex  mx-auto "></span>}>
        <Pricing pricingpromise={pricingpromise} ></Pricing>
      </Suspense>
      <ResulCharts></ResulCharts>
      <Suspense fallback={<span className="loading loading-bars loading-xl flex  mx-auto "></span>}>
        <MarksChart marksPromis={marksPromis} ></MarksChart>
      </Suspense>
    </main>
    </>
  )
}

export default App
