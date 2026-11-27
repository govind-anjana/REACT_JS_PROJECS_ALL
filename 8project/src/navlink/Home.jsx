function Home(){
    return(
        <div className="bg-indigo-500 p-4  flex justify-center">
        <div className="md:w-[80%]  bg-pink-400  p-4 font-serif" >
            <h1 className="text-center text-4xl">Home Page</h1>
            <div className="w-[100%] md:h-[550px]  overflow-hidden " >
                <img src="https://images.pexels.com/photos/33109/fall-autumn-red-season.jpg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2 " className=" hover:scale-125 duration-1000 cursor-pointer bg-cover"/>
            </div>  
            <h1 className="text-center text-4xl my-5">Cat</h1>
            <div className="w-[100%] md:h-[550px]  overflow-hidden" >
                <img src="https://images.pexels.com/photos/26436687/pexels-photo-26436687/free-photo-of-calico-cat-lying-on-a-rock.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2 " className=" hover:scale-125 duration-1000 cursor-pointer bg-auto"/>
                </div>  
        </div>
        </div>

    )
}
export default Home