import Recat from 'react'
import {Table,Button} from 'react-bootstrap'
function User(props){
    function demo(e){
        alert(e)
    }
    return(
        
        <div>
             <Table striped variant='dark'>
             <tbody>
        <tr>
            <td>{props.data.name}</td>
            <td>{props.data.email}</td>
            <td><Button onClick={()=>demo(props.data.name)}>Click</Button></td>
        </tr>
        </tbody></Table>
        </div>
    )
}
export default User