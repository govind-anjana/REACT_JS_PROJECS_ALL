function maingovind(reactElement,container){
    domElement=document.createElement(reactElement.type)
    domElement.innerHTML=reactElement.childrean
    domElement.setAttribute('href',reactElement.props.href)
    domElement.setAttribute('target',reactElement.props.target)
    container.appendChild(domElement)
    
}
 
const reactElement={
    type:"a",
    props:{
        href:'https://goggle.com',
        target:'_black'
    },
    childrean:'Click  Me googl Com '
}

const maincontainer=document.querySelector("#root");

maingovind(reactElement,maincontainer)
