import React from 'react'
import { useParams, useSearchParams } from 'react-router-dom'
import {electronics,accessories,fashion} from "./data.js"
import "./displayproducts.css"

function DisplayProducts({cart ,setCart}) {
  const[searchparams]=useSearchParams();
  const a=searchparams.get('search')
  console.log(a)
    const{categoryname}=useParams()
    let data1=[];
    if(categoryname=="electronicss"){
        data1=electronics
    }else if(categoryname=="accessoriess"){
        data1=accessories
    }else if(categoryname=="fashions"){
        data1=fashion
    }else{
      data1=[...electronics,...accessories,...fashion]
    }

   
    if(a){
      data1=data1.filter((x)=>x.name.toLocaleLowerCase().includes(a.toLocaleLowerCase()))
    }

     function items(i){
      // based on id filter
      let obj=data1.find((n)=>n.id===(i));
      // cart will check some condition by using some 
      let exist=cart.some((a)=>a.id==obj.id);
      if(exist){
        alert("product is already existed")
      } 
      else{
        alert("product added successfully")
        setCart([...cart,obj]);
      }
      
    }
    if(data1.length==0){
      return( <h1 style={{color:"white"}}>Product is not found....continue your search....!</h1>)
    } else{
  return (
    <div id='maindisdiv'>
      {
        data1.map((x)=>(
            <div id='disdiv' key={x.id}>
            <img id="pimg" src={x.image} alt={x.name} />
            <h2>{x.name}</h2>
            <h3>{x.category}</h3>
            <p>{x.inStock}</p>
            <p>{x.description}</p>
            <h2><b>PRICE: <span id='cost'>₹{x.price}</span></b></h2>
            <button id='btncart' onClick={()=>items(x.id)}>Add To Cart</button>

            </div>
        ))
      }
    </div>
  )
}
}

export default DisplayProducts
