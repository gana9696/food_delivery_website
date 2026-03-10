import React, { createContext, useState } from 'react'
import { food_items } from '../food'

export const dataContext = createContext()

function UserContext({children}) {
  const[cate,setcate] =useState(food_items)
  const [input ,setInput] =useState("")
   const[showCart ,setShowCart] =useState(false)

    let data ={
       input,
       setInput,
       cate,
       setcate,
       showCart,
       setShowCart
    } 
  return (
    <div>
       <dataContext.Provider value={data}> 
         {children}
      </dataContext.Provider>
    </div>
  )
}

export default UserContext
