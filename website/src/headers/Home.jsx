import React from 'react'
import { Link } from 'react-router-dom'
import Api from './Api'
function Home(){
    return(
        <div className='px-14 pt-20 '>
             <div className=' bg-white rounded-2xl '>
             <h1 className='text-4xl font-bold  text-center text-red-500 underline decoration-gray-500 pt-4'>PC Lenovo Laptop</h1>
             <br/>
             <div className='py-10 flex '>
             <div className='mx-14 shadow-2xl rounded-2xl shadow-silver-500 h-[400px] cursor-pointer px-3 relative '>
                <img src="https://media.gettyimages.com/id/479862357/photo/a-lenovo-ideapad-z500-touch-gaming-laptop-photographed-on-a-white-background-taken-on-july-3.jpg?s=612x612&w=0&k=20&c=sVZwPanmfUDIQNHs_rT_hw10L8v4QU9Be40-NkXTuag=" className='w-[400px] h-[300px] rounded-3xl  px-3 hover:scale-105 hover:duration-700'/>
                <p className='font-bold text-2xl float-left'>Lenovo i2</p>
                <p className='font-bold text-md float-right  mr-10'>&#8377; 15000</p>
                <Link to='Api/go' ><button className='border p-2 bg-black text-white rounded-2xl font-bold cursor-pointer absolute left-0 bottom-0 text-2xl'>But Now</button></Link>
             </div>
             <div className='mx-14 shadow-2xl rounded-2xl shadow-silver-500 h-[400px] cursor-pointer px-3 '>
                <img src="https://media.gettyimages.com/id/163943534/photo/a-lenovo-ideapad-u410-laptop-pc-photographed-on-white-taken-on-july-11-2012.jpg?s=612x612&w=0&k=20&c=_otUf2NQ6cG34jowbG-UxdjDNkQyNJl_5cYpCfoCpDU="  className='w-[400px] h-[300px] blur-none hover:scale-105 hover:duration-700 rounded-2xl'/>
                <p className='font-bold text-2xl float-left'>Lenovo i5</p>
                <p className='font-bold text-md float-right  mr-10'>&#8377; 20000</p>
             </div>
             <div className='mx-14 shadow-2xl rounded-2xl shadow-silver-500 h-[400px] px-3 cursor-pointer '>
                <img src="https://media.gettyimages.com/id/155696726/photo/a-lenovo-thinkpad-t420s-laptop-pc-taken-on-march-22-2012.jpg?s=612x612&w=0&k=20&c=Ihp0-dd57bP0uf9j5ZJbBtcEhwtOcnjcp-1GiQ-wXck="  className='w-[400px] h-[330px] brightness-100 hover:scale-105 hover:duration-700 rounded-3xl'/>
                
                <p className='font-bold text-2xl float-left'>Lenovo i9</p>
                <p className='font-bold text-md float-right mr-10'>&#8377; 230000</p>
                
                <br/>
                </div> 
             </div>
        <hr/>
        <h1 className='text-4xl font-bold  text-center text-green-500 underline decoration-black py-4'>PC HP Laptop</h1>
             <br/>
             <div className='py-10 flex'>
             <div className='mx-14 shadow-2xl rounded-2xl shadow-silver-500 h-[400px] cursor-pointer px-3 '>
                <img src="https://images.pexels.com/photos/17706646/pexels-photo-17706646/free-photo-of-news-on-laptop-screen.jpeg?auto=compress&cs=tinysrgb&w=600" className='w-[400px] h-[300px] rounded-3xl  p-3 hover:scale-105 hover:duration-700'/>
                <p className='font-bold text-2xl float-left'>HP i2</p>
                <p className='font-bold text-md float-right  mr-10'>&#8377; 15000</p>
             </div>
             <div className='mx-14 shadow-2xl rounded-2xl shadow-silver-500 h-[400px] cursor-pointer px-3 '>
                <img src="https://media.istockphoto.com/id/519518538/photo/windows-8-1-on-hp-pavilion-ultrabook.jpg?s=612x612&w=0&k=20&c=-F78iNgYxBTfB6kojv442awrNzjoWB-XYwDzmoMvdoo="  className='rounded-3xl w-[400px] h-[300px] blur-none hover:scale-105 hover:duration-700 p-3'/>
                <p className='font-bold text-2xl float-left'>HP i5</p>
                <p className='font-bold text-md float-right  mr-10'>&#8377; 20000</p>
             </div>
             <div className='mx-14 shadow-2xl rounded-2xl shadow-silver-500 h-[400px] px-3 cursor-pointer '>
                <img src="https://media.istockphoto.com/id/2152881346/photo/laptop-hp-15-bs157ur-3xy58ea-on-white-background.jpg?s=612x612&w=0&k=20&c=km0VP7D0-TjV2ZFvZb4mn3Nloaz3KVSYYM4hN_QoJHs="  className='w-[400px] h-[330px] brightness-100 hover:scale-105 hover:duration-700 p-3 rounded-3xl'/>
                
                <p className='font-bold text-2xl float-left'>Lenovo i9</p>
                <p className='font-bold text-md float-right mr-10'>&#8377; 230000</p>
                
                <br/>
                </div> 
             </div>
        <hr/>
             </div>
        </div>
    )
}
export default Home