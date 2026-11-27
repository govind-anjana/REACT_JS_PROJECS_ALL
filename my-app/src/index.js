import React from 'react';
import ReactDOM from 'react-dom/client';
 
import App from './App';
 
function MyApp(){
  return(
    <div>
    <h1>patel</h1>
    </div>
  )
}
 
let  anothergoggle=(
  <a href="" target="_block">Goggle</a>
)

const reactElement=React.createElement(
  'a',
  {href:'http://goggle.com',target:'_block'},'click'
)

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
    
   <App />
   
);
