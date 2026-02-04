import React from 'react'
import Movie from './Movie';
import About from './About';

function Home() {
  return (
    <div>
      <About/>
      <Movie />
    </div>

    // <div
    //   className="w-full min-h-screen bg-[url('https://xboxwire.thesourcemediaassets.com/sites/2/2023/05/Background-size1920x1080-4e1694a6-75aa-4c36-9d4d-7fb6a3102005-bc5318781aad7f5c8520.png')] bg-cover bg-top z-30"
    // >
    //   <div className="w-full min-h-screen bg-[rgba(0,0,0,0.7)] grid place-content-center text-white px-4 z-40">

    //     <div className="flex flex-col items-center max-w-3xl text-center">

    //       <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold py-2">
    //         Unlimited movies, shows,
    //       </h1>

    //       <span className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4">
    //         and more
    //       </span>

    //       <p className="text-sm sm:text-base md:text-lg">
    //         Starts at ₹149. Cancel at any time.
    //       </p>

    //       <p className="text-sm sm:text-base md:text-lg mt-3">
    //         Ready to watch? Enter your email to create or restart your membership.
    //       </p>

    //       {/* Email Section */}
    //       <div className="flex flex-col sm:flex-row gap-4 mt-6 w-full">
    //         <input
    //           type="text"
    //           placeholder="Email address"
    //           className="w-full sm:w-[350px] px-4 py-3 rounded-md text-white outline-none focus:ring-2 focus:ring-white bg-[rgba(0,0,0,0.4)]"
    //         />

    //         <button className="px-6 py-3 bg-red-600 hover:bg-red-700 transition rounded-md font-semibold text-lg">
    //           Get Started
    //         </button>

    //       </div>

    //     </div>
    //   </div>
    // </div>

  )
}

export default Home;
