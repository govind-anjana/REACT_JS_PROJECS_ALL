import React,{Table} from 'react'
import { Link } from 'react-router-dom'

function About(){
    const user=[
        {
            id:'1',
            name:'govind',
            add:'Mahawi'
        },
        {
            id:'2',
            name:'Hariom',
            add:'Mahawi'
        },
        {
            id:'3',
            name:'Girish',
            add:'Mahawi'
        }
    ]
    
    
    return (
        <div className='pt-10'>
        <h1>About page</h1>

        <table className='table-fixed  border   text-3xl' cellPadding='10px' border='2px' cellSpacing='5px'>
         <tbody>
         <tr>
            <th>Sr</th>
            <th>Name</th>
            <th>Address</th>
         </tr>
         
         {
            user.map((item,i) => 
                <tr key={i}>
                <td>{item.id}</td>
                <td>{item.name}</td>
                <td>{item.add}</td>
                </tr>
            
            )
        }
        </tbody>
         </table>
        </div>
    )
}
export default About