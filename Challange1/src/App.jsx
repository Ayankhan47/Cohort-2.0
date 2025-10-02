import React from 'react';
import { ShoppingCart } from 'lucide-react';
import BottomNav from './components/BottomNav';

const App = () => {
  return (
    <section id='main' className=' text-white'>
      <nav className='bg-zinc-900 p-5 px-10 flex justify-between items-center text-md font-medium'>
        <div className="left flex gap-5 ">
          <h1>Home</h1>
          <h1>About</h1>
          <h1>Drivers</h1>
          <h1>Tracks</h1>
          <h1>Contact</h1>
        </div>
        <div className="right flex gap-5">
          <button className='bg-white text-black px-3 py-1 rounded-xl font-semibold  '>
            Login
          </button>
           <ShoppingCart className='mt-2' />
        </div>
      </nav>
      <div className="banner h-[46vw] w-full relative ">
        <div className="image1 h-[17vw] w-[15vw] absolute z-100 top-[33%] right-[40%] overflow-hidden rounded-xl">
          <img src="./max-verstappen.jpg" className='object-center' alt="" />
        </div>
        <div className="image2 h-[17vw] w-[20vw] absolute z-100 top-[38%] right-[24%] overflow-hidden rounded-xl">
          <img src="./charlsleclerc.jpg" className='object-center' alt="" />
        </div>
        <div className="image3 h-[17vw] w-[15vw] bg-black absolute z-100 top-[30%] right-[10%] overflow-hidden rounded-xl">
          <img src="./lewis.webp" className='object-center' alt="" />
        </div>
        <div className="overlay absolute h-full w-full bg-[#000000a9] px-10 flex flex-col  gap-16 justify-center items-start">

          <h1 className='font-[monument] text-white px-70 text-[9vw] text-center'>Formula1</h1>
          <p className='text-white text-sm text-center w-[30%]'>Formula 1, also known as F1 or Grand Prix racing, is the highest class of international single-seater auto racing sanctioned by the Fédération Internationale de l'Automobile (FIA). The F1 season consists of</p>
          <button className='bg-black text-white border border-red-400 px-3 py-1 rounded-xl font-semibold mt-5'>
            know More
          </button>
        </div>
      <div className="bgImage h-full w-full bg-[url('https://wallpapercave.com/wp/wp12572579.jpg')] bg-cover bg-center">
      </div>

      </div>
      <BottomNav />
    </section>
  );
}

export default App;
