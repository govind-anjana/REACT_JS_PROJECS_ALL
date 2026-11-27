import React, { useContext, useEffect, useState } from "react";
import Item from "./Item";
import { Providercon } from "../store/Createcontests";
import ErroMeg from "./ErroMeg";
import Loader from "./Loader";

function AllItem() {
  const { postlist, actives } = useContext(Providercon);
  // const [actives, setactive] = useState(false);
    // useEffect(()=>{
    //   setactive(true);
    //  const controler=new AbortController();
    //       const sigma=controler.signal;
    //   fetch("https://dummyjson.com/posts",{sigma})
    //     .then((res) => res.json())
    //     .then((data) => {
    //       addinititem(data.posts)
    //       console.log(data.posts);
          
    //       setactive(false);
    //     });
    //     return ()=>{
    //       controler.abort()
    //     }
          
    // },[])       
    
  return (
    <>
      {actives && <Loader></Loader>}
      {!actives &&<ErroMeg ></ErroMeg>}
      {!actives && postlist.map(e =><Item key={e.id} post={e}></Item>
      )}
    </>
  )
}

export default AllItem;
