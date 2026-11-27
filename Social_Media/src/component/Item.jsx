import React, { useContext, useReducer } from 'react'
import "../app.css"
import { Providercon } from '../store/Createcontests'
function Item({post}) {
  const {deletePost} = useContext(Providercon);

   return <div className="card items" style={{width: "35rem"}}>

  <div className="card-body ">
    <p>ID:{post.id}</p>
    <h5 className="card-title">{post.title} <span className="btn position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger" onClick={()=>deletePost(post.id)}>
   X</span></h5>
    <p className="card-text">{post.body}</p>
    <p>likes People : {post.views || post.reactions}</p>
    {post.tags.map(e=> <button key={e} className="btn btn-primary xyz">{e}</button> )}
  </div>
  </div>
}
export default Item
