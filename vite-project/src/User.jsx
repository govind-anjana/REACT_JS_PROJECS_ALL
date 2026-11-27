import React,{Component} from 'react';
class User extends Component{
    constructor(){
        super();
        console.log("Constructor");
        this.state={name:"govind"}
        
    }
    componentDidMount(){
        console.log("componet");
    }
    render()
    {
        console.log(this.setState({name:'anjana'}))
    console.log("render");
    return(
        <div>
        
           <h1 className=''>Component Did Mount</h1>
          
        </div>
    )
}
}
export default User