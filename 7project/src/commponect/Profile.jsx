import React, { useContext, useState } from "react";
import UserConext from "../context/UserContext";
function Profile(){
    const {user}=useContext(UserConext)
    if(!user) return <div>Place Login</div>
    return <div>EelCome {user.username}</div>
  
}
 export default Profile;