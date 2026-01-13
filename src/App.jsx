import { Suspense } from 'react'
import './App.css'
import DaisyNav from './components/DaisyNav/DaisyNav'
import NavBar from './components/NavBar/NavBar'
import PricingOptions from './components/PricingOptions/PricingOptions'
import ResultsChart from './components/ResultsChart/ResultsChart'
import axios from 'axios'
import MarksChart from './components/MarksChart/MarksChart'

// fetch এর ক্ষেত্রে .json() করতে হয়
const pricingPromise = fetch('pricingData.json').then(res => res.json());

// axios এর ক্ষেত্রে .data রিটার্ন করতে হবে
// এখানে '/marksData.json' দেওয়া হলো যাতে এটি public ফোল্ডার থেকে ফাইলটি খুঁজে পায়
const marksPromise = axios.get('/marksData.json').then(res => res.data);

function App() {

  return (
    <>
      <header>
        <NavBar></NavBar>
      </header>
      <main>
 
        <Suspense               
        fallback={<span className="loading loading-spinner loading-lg"></span>}>
          <PricingOptions pricingPromise={pricingPromise}></PricingOptions>
        </Suspense>

        <Suspense fallback={<span className="loading loading-spinner loading-lg"></span>}>
          <MarksChart marksPromise={marksPromise}></MarksChart>
        </Suspense>

        {/* charts */}
        <ResultsChart></ResultsChart>

      </main>

    </>
  )
}

export default App