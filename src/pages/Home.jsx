import React, { useContext, useState } from 'react'
import Nav from '../components/Nav'
import Categories from '../Category'
import Card from '../components/Card'
import { food_items } from '../food'
import { dataContext } from '../context/Usercontext'
import { RxCross2 } from "react-icons/rx";
import Card2 from '../components/Card2'
import { useSelector } from 'react-redux'
import { toast } from 'react-toastify'

function Home() {
   
  let {cate ,setcate,input,showCart,setShowCart}=useContext(dataContext)



  function filter (category){
    if(category==="All"){
      setcate(food_items)
    }else{
     let newList = food_items.filter((item)=>(item.food_category===category))
     setcate(newList)
    }
  }
    
let items = useSelector(state=>state.cart)

let subtotal =items.reduce((total,item)=>total+item.qty*item.price,0)
let deliveryFee =20;
let tax = subtotal*0.5/100

let total =Math.floor( subtotal+deliveryFee+tax)


  return (
    <div className='w-full min-h-screen bg-slate-300 '>
     <Nav/>
     {!input?<div className='flex flex-wrap justify-center items-center gap-5 '>
        {Categories.map((item, index)=>{
             return <div key={index} className='bg-white w-[140px] h-[150px] flex flex-col items-center gap-5 p-5 justify-start text-[20px] font-semibold text-gray-600
             rounded-lg shadow-xl hover:bg-green-200 transition-all duration-200' 
             onClick={()=>filter(item.name)}>
                 {item.icon}
                 {item.name}
                </div>

              
           })}
      </div>:null}
      
      <div className='w-full flex flex-wrap gap-5 p-8 pb-8 px-30 items-center'>
        {cate.length>1?cate.map((item ,index)=>(
             <Card key={index} name={item.food_name} img={item.food_image}
             price={item.price} id={item.id} type={item.food_type} />
        ))
        :
        <div className='w-400 h-150 ml-80'>
          <img src="https://cdni.iconscout.com/illustration/premium/thumb/pizza-box-empty-error-404-illustration-svg-download-png-9032012.png" alt="" />
          
        </div>}
        
      </div>
      
      <div className={`w-full   md:w-[40vw] h-screen fixed top-0 right-0 bg-white shadow-xl p-6 transition-all duration-500 overflow-auto
         ${showCart?"translate-x-0":"translate-x-full"} flex flex-col items-center`}>
        <header className='w-full flex justify-between items-center '>
          <span className='text-green-400 text-[18px] font-semibold'>Order Items</span>
          <RxCross2  className='w-[30px] h-[30px] text-green-400 text-[18px] font-semibold
           cursor-pointer hover:text-gray-600' onClick={()=>setShowCart(false)}/>
        </header>
        {items.length>0? <>
          <div className='w-full mt-8 gap-6 flex flex-col '>
            {items.map((item)=>(
              <Card2 name={item.name} price={item.price} img={item.img} id={item.id} qty={item.qty}/>
            ))}
          </div>

          <div className='w-full border-t-2 border-b-2 border-gray-500 mt-7 flex- flex-col gap-2 p-8 '>
             <div className='w-full flex justify-between items-center'>
               <span className='text-lg text-gray-600 font-semibold '>Subtotal</span>
               <span className='text-lg text-green-400 font-semibold'>Rs {subtotal}/-</span>
             </div>
             
             <div className='w-full flex justify-between items-center'>
               <span className='text-lg text-gray-600 font-semibold '>Delivery Fee</span>
               <span className='text-lg text-green-400 font-semibold'>Rs {deliveryFee}/-</span>
             </div>

             <div className='w-full flex justify-between items-center'>
               <span className='text-lg text-gray-600 font-semibold '>Taxes</span>
               <span className='text-lg text-green-400 font-semibold'>Rs {tax}/-</span>
             </div>

          </div>

          <div className='w-full flex justify-between items-center gap-2 p-6'>
               <span className='text-lg text-gray-700 font-bold '>Total</span>
               <span className='text-lg text-gray-700 font-bold'>Rs {total}/-</span>
            </div>

            <button className='bg-green-300 w-[80%] p-3 text-gray-700 rounded-lg hover:bg-green-400 hover:text-black
         transition-all font-semibold cursor-pointer' onClick={()=>{
          toast.success("Order Place")
         }}>Place Order</button>
        </>
        :
        <div className=' w-100 h-150 mt-30'>

          <img src="https://www.bhojdeals.com/static/img/empty-cart.afa6a28.png" alt="" />
          
        </div>}
       
      </div>
      
    </div>
  )
}

export default Home
