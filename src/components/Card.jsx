import React from 'react'
import image1 from '../assets/image1.avif'
import { LuLeafyGreen } from "react-icons/lu";
import { GiRoastChicken } from "react-icons/gi";
import {useDispatch} from "react-redux"
import { AddItem } from '../redux/cartSlice';
import { toast } from 'react-toastify';

function Card({name,price,img,id,type}) {
  
  let dispatch = useDispatch()


  return (
    <div className='w-75 h-100 bg-white p-3 rounded-lg flex flex-col gap-3 shadow-xl hover:border-2 border-green-400'>

      <div className='w-full h-[60%] overflow-hidden rounded-lg'>
      <img src={img} alt="" className='object-cover'/>
      </div>

      <div className='text-2xl font-semibold'>
       {name}
      </div>

      <div className='w-full flex justify-between items-center'>
         <div className='text-lg font-bold text-green-500'>Price {price}/-</div>
         <div className='flex justify-center items-center gap-2 text-green-500 text-lg font-semibold'>
           {type=="veg"? <LuLeafyGreen/>:<GiRoastChicken />}
            <span>{type}</span></div>
      </div>
      <button className='bg-green-300 w-full p-3 text-gray-700 rounded-lg hover:bg-green-400 hover:text-black
         transition-all font-semibold ' 
         onClick={()=>
         { dispatch(AddItem({id:id ,name:name, price:price,img:img ,qty:1
         }));toast.success("Item added to Cart")}}>
         Add to dish
        </button>
    </div>
  )
}

export default Card
