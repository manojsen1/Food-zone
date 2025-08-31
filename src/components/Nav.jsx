import React, { useEffect,useContext } from 'react'
import { MdFastfood } from "react-icons/md";
import { IoSearchSharp } from "react-icons/io5";
import { CiShoppingCart } from "react-icons/ci";
import  { dataContext } from '../context/UserContext';
import food_items from '../food';
import { useSelector } from 'react-redux';

function Nav() {
  let {input,setInput , cate,setCate,showCart,setShowCart} = useContext(dataContext);
  useEffect(()=>{
   let newList = food_items.filter((item)=>item.food_name.includes(input) || item.food_name.toLowerCase().includes(input) )
   setCate(newList)
  },[input])
  let items = useSelector(state=>state.cart)
  console.log(items)
  return (
    <div className='w-full h-[100px] flex justify-between items-center px-5 md:px-8 '>
      <div className="w-[60px] h-[60px] bg-white flex items-center justify-center rounded-md ">
        <MdFastfood className='w-[30px] h-[30px] text-green-500 shadow-xl' />
      </div>
      <form  action="" className='w-[45%] h-[60px] bg-white flex items-center  rounded px-5 gap-5 shadow-md md:w-[70%]' onSubmit={(e)=>e.preventDefault()}>
        <IoSearchSharp className='text-green-500  w-5 h-5 ' />
        <input type="text" placeholder='Search Items...' className='bg-white w-[100%] outline-none text-[16px] md:text-xl ' onChange={(e)=>setInput(e.target.value)} value={input}/>
        </form>
        <div className="w-[60px] h-[60px] bg-white flex justify-center items-center rounded-md relative cursor-pointer" onClick={()=>{
          setShowCart(true)
        }}>
          <span className='absolute top-0 right-2 text-green-500 font-bold text-[18px]'>{items.length}</span>
          <CiShoppingCart  className='w-[30px] h-[30px] text-green-500 shadow-xl' />
        </div>

    </div>
  )
}

export default Nav
