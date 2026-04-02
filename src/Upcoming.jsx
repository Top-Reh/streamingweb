import React from 'react'

const Upcoming = ({ title }) => {
  return (
    <div className='w-full flex flex-col gap-5 items-start'>
      <h2 className='text-[17px] font-semibold bg-white text-black pl-5 pr-5 pt-1 pb-1 rounded-full'>{title}</h2>
      <table className='w-full text-center gap-5'>
        <thead className='h-16 text-white text-[17px]'>
          <tr >
            <th className='font-medium'></th>
            <th className='font-medium'>Time</th>
            <th className='font-medium'>Match</th>
            <th className='font-medium'>Competition</th>
            <th className='font-medium'>Status</th>
          </tr>
        </thead>
        <tbody className=''>
          <tr className='pt-4'>
            <td className='pt-4'>1</td>
            <td className='pt-4'>10:00 AM</td>
            <td className='flex items-center justify-center gap-5 font-medium text-[17px] pt-4'>
              <span className='flex items-center gap-3 font-medium text-[17px]'><img src='https://i.pinimg.com/736x/c4/3f/d6/c43fd638101be51bd4cf2f1282be7d2c.jpg' alt='Team Logo' className='w-8 h-8 rounded-full'></img> Onic</span>
              | VS |
              <span className='flex items-center gap-3 font-medium text-[17px]'>RRQ <img src='https://i.pinimg.com/736x/c4/3f/d6/c43fd638101be51bd4cf2f1282be7d2c.jpg' alt='Team Logo' className='w-8 h-8 rounded-full'></img> </span>
            </td>
            <td className='pt-4'>Championship</td>
            <td className='text-green-200 pt-4'>Upcoming</td>
          </tr>
          <tr className='pt-4'>
            <td className='pt-4'>1</td>
            <td className='pt-4'>10:00 AM</td>
            <td className='flex items-center justify-center gap-5 font-medium text-[17px] pt-4'>
              <span className='flex items-center gap-3 font-medium text-[17px]'><img src='https://i.pinimg.com/736x/c4/3f/d6/c43fd638101be51bd4cf2f1282be7d2c.jpg' alt='Team Logo' className='w-8 h-8 rounded-full'></img> Onic</span>
              | VS |
              <span className='flex items-center gap-3 font-medium text-[17px]'>RRQ <img src='https://i.pinimg.com/736x/c4/3f/d6/c43fd638101be51bd4cf2f1282be7d2c.jpg' alt='Team Logo' className='w-8 h-8 rounded-full'></img> </span>
            </td>
            <td className='pt-4'>Championship</td>
            <td className='text-green-200 pt-4'>Upcoming</td>
          </tr>
          <tr className='pt-4'>
            <td className='pt-4'>1</td>
            <td className='pt-4'>10:00 AM</td>
            <td className='flex items-center justify-center gap-5 font-medium text-[17px] pt-4'>
              <span className='flex items-center gap-3 font-medium text-[17px]'><img src='https://i.pinimg.com/736x/c4/3f/d6/c43fd638101be51bd4cf2f1282be7d2c.jpg' alt='Team Logo' className='w-8 h-8 rounded-full'></img> Onic</span>
              | VS |
              <span className='flex items-center gap-3 font-medium text-[17px]'>RRQ <img src='https://i.pinimg.com/736x/c4/3f/d6/c43fd638101be51bd4cf2f1282be7d2c.jpg' alt='Team Logo' className='w-8 h-8 rounded-full'></img> </span>
            </td>
            <td className='pt-4'>Championship</td>
            <td className='text-green-200 pt-4'>Upcoming</td>
          </tr>
        </tbody>
      </table>
    </div>
  )
}

export default Upcoming