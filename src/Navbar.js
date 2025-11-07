import React from 'react'
import Dashbar from './Dashbar'
import { Link } from 'react-router-dom'

export const Navbar = () => {
  return (
    <div> 
        <ul>
            
            <link to='/Home'><li>Home</li></link>
            <link to='/Dashbar'><li>Dashbar</li></link>
        </ul>
        
        
    
    </div>
  )
}
