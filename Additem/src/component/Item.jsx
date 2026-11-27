import React from "react";
const mustyle = {
  color: "red",
  backgroundColor: "orange",
  float: "right",
  minWidth: "80px",
};
function Item({ data,boll,addClick }) {
    // const clickevent =(e)=>{
    //     console.log(e);     
    // }
  return (
    <li className={`list-group-item ${boll && 'active'} `}>
      {data}
      <button onClick={addClick} style={mustyle}>
        Buy
      </button>
    </li>
  );
}

export default Item;
