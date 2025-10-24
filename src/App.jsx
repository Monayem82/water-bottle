import React, { Suspense } from 'react'
import './App.css'
import Bottles from './components/Bottles/Bottles';

const BottlesPromise = fetch('bottles.json').then(res => res.json());


function App() {

  return (
    <>

      <h1>Buy Water Bottle</h1>
      <Suspense fallback={<h2>Bottle Data Loading...</h2>}>
      <Bottles BottlesPromise={BottlesPromise}>
      </Bottles>    

      </Suspense>

    </>
  )
}

export default App
