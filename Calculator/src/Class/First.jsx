import React from 'react'
class First extends React.Component {
    constructor(props) {
        super(props) 
            this.state={count:0};
     
    }
    render(){
        return(
            <>
            <h1>{this.state.count}</h1>
            <button type="submit"  onClick={()=>{this.setState((co)=>({count:co.count+1}))} }>Increment</button>
             
            <button style={{padding:'3px'}} onClick={()=>this.setState({count:this.state.count-1})}>Decrement</button>
            </>
        )
    }
}
export default First