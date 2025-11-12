import React from "react";


const Hero = ({darkmode}) => {
  return (
    <>
    

      <div className={`flex justify-between flex-col px-8 md:px-20 py-20 md:py-10 ${darkmode? 'bg-neutral-800':'bg-white'} md:flex-row 
`}>
{<style>
{`
@keyframes moveUp {
  0% {
    transform: translateY(150px);
    opacity: 0;
  }
  100% {
    transform: translateY(0);
    opacity: 1;
    }
}
`}
</style>}

      {/* first section  */}
      <div className="flex items-center justify-center">
        <div className="flex flex-col gap-6 ">
        <p className={`${darkmode? 'text-neutral-300':'text-neutral-400'} font-semibold animate-[moveUp_0.2s_ease] opacity-0 [animation-fill-mode:forwards] z-10`}>Work Smarter , Achieve More</p>
          <h1 className={` min-w-[220px] font-bold text-3xl md:text-5xl ${darkmode? 'text-white':'text-black'} animate-[moveUp_0.4s_ease] opacity-0 [animation-fill-mode:forwards]`}>
            Simple fitness <br /> experience for <br />
            everyone.
          </h1>
          <p className={`${darkmode? 'text-gray-300': 'text-gray-600'} animate-[moveUp_0.6s_ease] opacity-0 [animation-fill-mode:forwards]`}>
            Track your workouts, get better results, and be the best version <br /> of
            you. Less thinking, more lifting.
          </p>
          <div className="flex-col md:flex-row flex gap-4 animate-[moveUp_0.8s_ease] opacity-0 [animation-fill-mode:forwards]">
            <button className={`w-40 max-w-50 py-3 px-6 bg-orange-400 rounded-4xl border ${darkmode? 'border-gray-600':'border-gray-400'} cursor-pointer hover:bg-orange-600 text-white`}>Get Started</button>
            <button className={`w-40 max-w-50 py-3 px-6 rounded-4xl border ${darkmode? 'border-gray-600 text-white':'border-gray-400'} hover:bg-orange-400 cursor-pointer`}>View Pricing</button>
          </div>
        </div>
      </div>
      {/* second section  */}
      <div className="items-center flex justify-center mt-10">
        <img className={`md:w-[40vw] sm:w-[60vw] ${darkmode?'text-neutral-800':'text-white'} animate-[moveUp_1s_ease] opacity-0 [animation-fill-mode:forwards]`} src='/watch.png' alt='img' />
      </div>
    </div>
    </>
  );
};

export default Hero;
