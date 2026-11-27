import React from 'react'
import { Link, NavLink, useParams } from 'react-router-dom'

function Card({data}){
      const {id}=useParams();
        
 return (
   <div> 
   { data.filter( (items )=> items.id === id ).map((items,index) =>{
      return(
         <div className='h-screen bg-gray-500 px-[20px] md:p-[120px]'>
        <div className='shadow-xl bg-pink-500 rounded-2xl md:p-5 md:flex'>
         <div className='md:mr-10'>
            <img src={items.img} className='md:w-[200px] md:h-[310px] rounded-2xl' alt='ff'/>
            <div className='flex mt-5'>
            <button className='uppercase bg-blue-500 px-4 py-2 text-lg font-bold text-white mr-5 rounded-lg'>Add Card</button>
            <Link to={`/Api/${items.id}`}><button className='uppercase bg-yellow-300 px-4 py-2 text-lg font-bold  rounded-lg'>Buy now</button></Link>
            </div>
            </div>
            <div className='bg-white rounded-xl w-full px-[50px] text-2xl'>
            <h1 className='text-2xl text-center text-red-500 underline hover:text-black font-bold cursor-pointer duration-700 my-4'>Details</h1>
            <p className='font-serif font-bold'>{items.company} <span className='font-sans text-green-500'>{items.title}</span></p>
            <p><span className='font-bold text-2xl'>&#8377;{ items.price-((items.price*items.discount)/100).toFixed(0)}</span>  
            <span className='ml-5 text-md text-gray-500 line-through'>&#8377;{items.price}</span>
            <span className='ml-5 text-md  text-green-600'>{items.discount} %off </span>
             </p>
         <p className='text-green-600 font-serif text-xl pt-2'>Extra &#8377;4000 off</p>
         <p className='pl-1'>Available offers</p>
         <ul className='text-xl'>
            <li><b>Bank Offer</b> 5% Cashbacbk On FlipKart Axix Bank Card <span className='pl-2 font-bold text-blue-600'>T&C</span></li>
            <li><b>Special PriceGet</b> extra ₹4000 off (price inclusive of cashback/coupon)<span className='pl-2 font-bold text-blue-600'>T&C</span></li>
            <li><b>Freebie Spotify</b> Premium - 3M at ₹119 <span className='pl-2 font-bold text-blue-600'>T&C</span></li>
            <li><b>Partner</b> OfferMake a purchase and enjoy a surprise cashback/ coupon that you can redeem later!</li>
            <li>Extra 10% Off On Combo Mobile & Case- (Fheit,VM) <span className='pl-2 font-bold text-blue-600'>T&C</span></li>
            <li>Extra 10% Off On Combo Mobile & Case- (Hupshy,GadgetM) <span className='pl-2 font-bold text-blue-600'>T&C</span></li>
            {/* <li>Extra 10% Off On Combo Mobile & Casecover- Jun'24 <span className='pl-2 font-bold text-blue-600'>T&C</span></li> */}
         </ul>
         </div>
        </div>
        </div>
      )
   } )}
   </div>
 )
}
export default Card