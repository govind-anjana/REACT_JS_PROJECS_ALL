import {Link} from 'react-router-dom'
function Fouter(){
    return(
        <>
    <div className="bg-gray-300 grid sm:grid-cols-12 md:text-3xl">
    <div className="md:col-span-5 m-5"><img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTr2WDpeG0xDbgwvgbHZuPzYr24ya4eweapIw&s" className="md:w-[70%] bg-auto m-auto rounded-lg w-[100%]"/></div>
      <div className="md:col-span-7" >
        <table width='90%' cellPadding='10'>
            <tbody>
                <tr className="uppercase font-semibold">
                        <td>Resources</td>
                        <td>Follow Us</td>
                        <td>Legal</td>    
                </tr>   
                <tr>
                    <td><Link to="/">Home</Link></td>
                    <td><Link to="">Github</Link></td>
                    <td><Link to="">Privecy Police</Link></td>
                </tr>
                <tr>
                    <td><Link to="About">About</Link></td>
                    <td><Link to="">Discord</Link></td>
                    <td><Link to="">Terms & Conditions</Link></td>
                </tr>
            </tbody>
        </table>
        
      </div>  
    </div>
         
        </>
    )
}
export default Fouter