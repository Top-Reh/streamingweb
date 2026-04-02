import React from 'react'

const UpcomingLive = ({ status }) => {

    const customClass = status === "Home" ? "flex justify-start gap-5" : "grid grid-cols-3 gap-6 justify-center";
    const kidsClass = status === "Home" ? "w-80 h-40 shrink-0" : "w-full h-50";

  return (
    <div className='w-full flex flex-col gap-5 items-start'>
        <h2 className='text-[17px] font-semibold bg-green-500 pl-5 pr-5 pt-1 pb-1 rounded-full'>Upcoming Live</h2>
        <div className={`w-full ${customClass} items-center  overflow-x-auto hide-scrollbar`}>
            <div className={`${kidsClass} bg-gray-500 rounded-xl relative flex flex-col gap-0 justify-end items-start pl-4 pr-4 pb-5 shrink-0`}>
                <span className='w-4 h-4 rounded-full bg-red-500 z-10 absolute top-3 left-3'></span>
                <h4 className='text-white text-[14px] font-semibold'>Gamer1</h4>
                <p className='text-white text-[13px]'>Let's take that chicken!</p>
            </div>
            <div className={`${kidsClass} bg-gray-500 rounded-xl relative flex flex-col gap-0 justify-end items-start pl-4 pr-4 pb-5 shrink-0`}>
                <span className='w-4 h-4 rounded-full bg-red-500 z-10 absolute top-3 left-3'></span>
                <h4 className='text-white text-[14px] font-semibold'>Gamer1</h4>
                <p className='text-white text-[13px]'>Let's take that chicken!</p>
            </div>
            <div className={`${kidsClass} bg-gray-500 rounded-xl relative flex flex-col gap-0 justify-end items-start pl-4 pr-4 pb-5 shrink-0`}>
                <span className='w-4 h-4 rounded-full bg-red-500 z-10 absolute top-3 left-3'></span>
                <h4 className='text-white text-[14px] font-semibold'>Gamer1</h4>
                <p className='text-white text-[13px]'>Let's take that chicken!</p>
            </div>
            <div className={`${kidsClass} bg-gray-500 rounded-xl relative flex flex-col gap-0 justify-end items-start pl-4 pr-4 pb-5 shrink-0`}>
                <span className='w-4 h-4 rounded-full bg-red-500 z-10 absolute top-3 left-3'></span>
                <h4 className='text-white text-[14px] font-semibold'>Gamer1</h4>
                <p className='text-white text-[13px]'>Let's take that chicken!</p>
            </div>
            <div className={`${kidsClass} bg-gray-500 rounded-xl relative flex flex-col gap-0 justify-end items-start pl-4 pr-4 pb-5 shrink-0`}>
                <span className='w-4 h-4 rounded-full bg-red-500 z-10 absolute top-3 left-3'></span>
                <h4 className='text-white text-[14px] font-semibold'>Gamer1</h4>
                <p className='text-white text-[13px]'>Let's take that chicken!</p>
            </div>
        </div>
    </div>
  )
}

export default UpcomingLive