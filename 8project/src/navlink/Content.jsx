import React from 'react'
import { useParams } from 'react-router-dom'
function Content(){
    const {id}=useParams("11");
    return(
        <>
            <div >
                <h1 className='text-4xl text-center p-5'>Govind :{id}</h1>
            </div>
        </>
    )
}
export default Content