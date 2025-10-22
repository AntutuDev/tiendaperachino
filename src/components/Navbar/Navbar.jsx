import React from 'react'
import "./Navbar.css"
import {Link} from 'react-router-dom'
import { useCart } from '../CartContext/CartContext'

function Navbar() {

  const {carrito} = useCart();
  const totalProductos = carrito.reduce((acc, producto) =>
  acc + producto.cantidad, 0)

  

  return (
    
    <section className = 'header'>
      <h1 className = 'logo'>TIENDA<span> PERACHINO</span></h1>
      
      <nav className='Navbar'>
        
      </nav>
      <div className='icons'>
        <Link to = "/" className = 'home-button'>
          <i className= 'fas fa-home'></i>
        </Link>
        <Link to = "/carrito" className = 'icon-button'>
          <i className= 'fas fa-shopping-cart'></i>
          <span className='counter'>{totalProductos}</span>
        </Link> 
      </div>
    </section>
  )
}

export default Navbar
