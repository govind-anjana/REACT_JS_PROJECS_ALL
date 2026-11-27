import React,{Component } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import User from './User'
class App extends Component {
   constructor(){
    super();
    console.log("cons");
   }
   
render(){
  console.log("render");
  return (
    <>
    <h1>Component Did Update </h1>
  
    </>
  )
}
}
export default App
