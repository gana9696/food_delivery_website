import React from 'react'
import { RiDeleteBin6Line } from "react-icons/ri";

import image1 from '../assets/image1.avif'
import { useDispatch } from 'react-redux';
import { DecrementQty, IncrementQty, RemoveItem } from '../redux/cartSlice';
function Card2({name,id,price,img,qty}) {

  let dispatch =useDispatch()
  return (
    <div className='w-full h-30 p-2 shadow-lg flex justify-between'>
      <div className='w-[60%] h-full flex gap-5'>
        <div className='w-[50%] h-full overflow-hidden rounded-lg'>
            <img src={img} alt="" className='object-cover shadow-lg' />
        </div>
        <div className='w-[40%] h-full flex flex-col gap-3'>
            <div className='text-lg text-gray-600 font-semibold'>{name}</div>
            <div className='w-[110px] h-[50px]  flex overflow-hidden rounded-lg shadow-lg text-green-400 border-2
             border-green-400 font-semibold text-xl'>
                <button className='w-[30%] h-full bg-white flex justify-center items-center hover:bg-gray-300 cursor-pointer '
                 onClick={()=> qty>1?dispatch(DecrementQty(id)):1}>-</button>
                <span className='w-[40%] h-full bg-gray-200 flex justify-center items-center cursor-pointer '>{qty}</span>
                <button className='w-[30%] h-full bg-white flex justify-center items-center hover:bg-gray-300 cursor-pointer'
                onClick={()=>dispatch(IncrementQty(id))}>+</button>
            </div>
        </div> 
      </div>
      <div className='flex flex-col justify-start items-end gap-6'>
        <span className='text-xl text-green-400 font-semibold'>Rs {price}/-</span>
         <RiDeleteBin6Line className='w-7 h-7 text-red-400 cursor-pointer'
         onClick={()=>dispatch(RemoveItem(id))} />
      </div>
    </div>
  )
}

export default Card2
