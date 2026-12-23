import patternHills from "./assets/images/pattern-hills.svg";
import facebookSvg from "./assets/images/icon-facebook.svg";
import pinterestSvg from "./assets/images/icon-pinterest.svg";
import igSvg from "./assets/images/icon-instagram.svg";


function App() {
  return (
    <main className="min-h-screen flex flex-col gap-15 items-center justify-center main font-sans px-2 relative">
      <h1 className="text-white text-3xl tracking-widest text-center font-semibold w-full">WE'RE LAUNCHING SOON</h1>

      <div className="grid grid-cols-4 gap-3">
        <div className="flex flex-col gap-5">
          <div className="relative">
            <div className="bg-slate-700 py-5 px-10 rounded-lg"></div>
            <p className="text-pink text-4xl font-bold absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2">08</p>
            <p className="shadow-inner bg-gray-800 h-px w-full text-4xl font-bold absolute left-0 top-1/2 -translate-y-1/2"></p>
            <div className="bg-slate-700 py-5 px-10 rounded-lg"></div>
          </div>
          <p className="text-lavender text-center tracking-widest text-[13px] font-semibold">DAYS</p>
        </div>

        <div className="flex flex-col gap-5">
          <div className="relative">
            <div className="bg-slate-700 py-5 px-10 rounded-lg"></div>
            <p className="text-pink text-4xl font-bold absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2">23</p>
            <p className="shadow-inner bg-gray-800 h-px w-full text-4xl font-bold absolute left-0 top-1/2 -translate-y-1/2"></p>
            <div className="bg-slate-700 py-5 px-10 rounded-lg"></div>
          </div>
          <p className="text-lavender text-center tracking-widest text-[13px] font-semibold">HOURS</p>
        </div>

        <div className="flex flex-col gap-5">
          <div className="relative">
            <div className="bg-slate-700 py-5 px-10 rounded-lg"></div>
            <p className="text-pink text-4xl font-bold absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2">55</p>
            <p className="shadow-inner bg-gray-800 h-px w-full text-4xl font-bold absolute left-0 top-1/2 -translate-y-1/2"></p>
            <div className="bg-slate-700 py-5 px-10 rounded-lg"></div>
          </div>
          <p className="text-lavender text-center tracking-widest text-[13px] font-semibold">MINUTES</p>
        </div>

        <div className="flex flex-col gap-5">
          <div className="relative">
            <div className="bg-slate-700 py-5 px-10 rounded-lg"></div>
            <p className="text-pink text-4xl font-bold absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2">41</p>
            <p className="shadow-inner bg-gray-800 h-px w-full text-4xl font-bold absolute left-0 top-1/2 -translate-y-1/2"></p>
            <div className="bg-slate-700 py-5 px-10 rounded-lg"></div>
          </div>
          <p className="text-lavender text-center tracking-widest text-[13px] font-semibold">SECONDS</p>
        </div>
        

      </div>

      <div className="">
        <img className="absolute bottom-0 h-50 left-0 z-0" src={patternHills} alt="" />
        <div className="flex justify-center gap-8 top-50 z-10 relative">
          <img src={facebookSvg} alt="" />
          <img src={pinterestSvg} alt="" />
          <img src={igSvg} alt="" />
        </div>
      </div>

    </main>
  )
}

export default App