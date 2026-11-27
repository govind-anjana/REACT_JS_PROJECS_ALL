import React, { useContext, useRef } from 'react'
import { Providercon } from '../store/Createcontests';


function Form() {
const {additem}=useContext(Providercon);
  const idele=useRef();
  const titleele=useRef();
  const bodyele=useRef();
  const reactionele=useRef();
  const keywordele=useRef();

  const handlesubmit=(e)=>{
    e.preventDefault();
   const id=idele.current.value;
   const title=titleele.current.value;
   const body=bodyele.current.value;
   const reaction=reactionele.current.value;
   const keyword=keywordele.current.value.split(" ");

   fetch('https://dummyjson.com/posts/add', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      userId: id,
      title: title,
      body:body,
      tags:keyword,
      reactions:reaction
      // views:12  
    })
  })
  .then(res => res.json())
  .then(obj=>additem(obj)
  );
    // additem(id,title,body,reaction,keyword);  
    // idele.current.value="";
    // titleele.current.value="";
    // bodyele.current.value="";
    // reactionele.current.value="";
    // keywordele.current.value="";
  }

  return <form className='form' onSubmit={handlesubmit}>
  <div className="row mb-3">
    <label htmlFor="inputPassword3" className="col-sm-3 col-form-label">Post Enter User Id</label>
    <div className="col-sm-9">
      <input type="text" ref={idele} placeholder='Enter user Id' className="form-control" id="id"/>
    </div>
  </div>
  <div className="row mb-3">
    <label htmlFor="inputPass" className="col-sm-3 col-form-label">Post Title</label>
    <div className="col-sm-9">
      <input type="text" ref={titleele} className="form-control" id="title"/>
    </div>
  </div>
  <div className="row mb-3">
    <label htmlFor="inputPassword3" className="col-sm-3 col-form-label">Post Content</label>
    <div className="col-sm-9">
      <textarea type="text" ref={bodyele} className="form-control" id="body"></textarea>
    </div>
  </div>
  <div className="row mb-3">
    <label htmlFor="inputPassword3" className="col-sm-3 col-form-label">Number of Rection</label>
    <div className="col-sm-9">
      <input type="text" ref={reactionele} className="form-control" id="reaction"/>
    </div>
  </div>
  <div className="row mb-3">
    <label htmlFor="inputPassword3" className="col-sm-3 col-form-label">Keyword space</label>
    <div className="col-sm-9">
      <input type="text" ref={keywordele} className="form-control" id="keyword"/>
    </div>
  </div>
  <button type="submit" className="btn btn-primary">Submit</button>
</form>
}

export default Form
