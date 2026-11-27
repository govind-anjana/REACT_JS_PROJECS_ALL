import { useContext } from "react"
import UserContexts from "../contexts/UserContexts"

function Profile(){
    const {user}=useContext(UserContexts)
     
        
        if(!user) return <div>Place Login</div>

        return <div>WelCome :{user.text}</div>
        
   
}
export default Profile