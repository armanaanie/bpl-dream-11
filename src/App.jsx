import Navbar from './components/navbar/navbar'
import './App.css'
import Banner from './components/navbar/homepage/banner/Banner'
import Players from './components/navbar/homepage/banner/players/Players';
import { Suspense } from 'react';
import { useState } from 'react';
import { ToastContainer} from 'react-toastify';

const fetchPlayers=async()=>{
  const res= await fetch("/data.json");
  return res.json()
}
function App() {
const playersPromise=fetchPlayers();
const [coin,setCoin]=useState(500000)

  return (
    <>
     <Navbar coin={coin}></Navbar>
     <Banner></Banner>
    <Suspense fallback={<span className="loading loading-infinity loading-xl"></span>}> <Players key={playersPromise.name} playersPromise={playersPromise} setCoin={setCoin} coin={coin}></Players></Suspense>

    <ToastContainer />
    </>
  )
}

export default App
