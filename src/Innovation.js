

import React,{useState} from 'react' 
import Mainpage from './Projectwe.js/Mainpage'
import './App.css'
import Header from './Projectwe.js/Header'
import Collection from './Projectwe.js/Collection'
import Beauty from './Projectwe.js/roters/Beauty'
import Kids from './Projectwe.js/roters/Kids'
import Banners from './Projectwe.js/Banners'
import Men from './Projectwe.js/roters/Men'
import App from './App'
import Women from './Projectwe.js/roters/Women'





const Innovation = () => {
  const[state,setstate] =useState(Mainpage)
  const[city,setcity]= useState("")
  

  
  
  return (
    <div>
      
      
    
    <div className='vinod1'>

      
      <div className='chandra'> 
            <h1>shoppyweb</h1>
        </div>
        <div className='sai'>
            <ul>
             

               
                
                
                <button onClick={()=>setstate(Men)}><li>Men</li></button>
                <button onClick={()=>setstate(Women)}><li> Women</li></button>
                <button onClick={()=>setstate(Kids)}><li> Kids</li></button>
                <button onClick={()=>setstate(Beauty)}><li> Beauty</li></button>
                

                
                   
                   
    
            </ul>
        </div>
        <div className='patel'>
            <input type='text'   placeholder='search...' ></input>
        </div>
        <div className='raghu'>
            <ul>
               <a href='sing.html'><li>.singin/</li></a>
                              <a href='sing.html'><li>.singup/</li></a>   
                            <a href='sing.html'><li>cart</li></a>
            </ul>
        </div>
      </div>
    {state}
      <div>
          <h1 className='www'>back to Home </h1>
        </div>  
        </div> 
        

            
  )
}

export default Innovation





