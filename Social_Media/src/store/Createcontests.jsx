import { createContext, useReducer, useState,useEffect } from "react";

export const Providercon = createContext({
  postlist: [],
  additem: () => {},
  // actives:false,
  deletePost: () => {},
})

const reducer = (currenpostlist, action) => {
 let newitems=currenpostlist;
  if(action.type=="Delete"){
    newitems=currenpostlist.filter((post)=>post.id !=action.payload.id);
  }
  else if(action.type=="Additem"){
   
    newitems=[action.payload,...currenpostlist];
  }
  else if(action.type=="Addinititems"){
    console.log(action.payload.currentdatas);  
    newitems=action.payload.currentdatas
  }
  return newitems
};
  
const ContextProvider = ({ children }) => {
  const [actives, setactive] = useState(false);
  const additem = (post) => {
    console.log(post);
      dispatch({
        type:"Additem",
        payload:post
      })
  };
  const addinititem = (currentdatas) => {
      dispatch({
        type:"Addinititems",
        payload:{
           currentdatas
        }
      })
  };
  const deletePost = (id) =>  {  
    dispatch({
      type:"Delete",
      payload:{
       id
      }
    })  
  }
      useEffect(()=>{
        setactive(true);
       const controler=new AbortController();
            const sigma=controler.signal;
        fetch("https://dummyjson.com/posts",{sigma})
          .then((res) => res.json())
          .then((data) => {
            addinititem(data.posts)   
            setactive(false);
          });
          return ()=>{
            controler.abort()
          }
            
      },[])  ;    
  const [postlist, dispatch] = useReducer(reducer, []);

  return (
    <Providercon.Provider value={{ postlist, additem,actives, deletePost }}>
      {children}
     </Providercon.Provider>
  );
};

export default ContextProvider;
