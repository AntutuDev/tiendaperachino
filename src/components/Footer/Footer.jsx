import React from 'react'
import './Footer.css'

function Footer() {
  return (
     <section id="footer">
        <div className="footer-col">
            <h3>Productos Destacados</h3>
            <ul>
                <li>Sombreros</li>
                <li>Bolsos</li>
                <li>Cardigans</li>
                <li>Calzado de oficina</li>
            </ul>
        </div>
    
        <div className="footer-col">
            <h3>Productos Populares</h3>
            <ul>
                <li>Bufandas</li>
                <li>Playeras</li>
                <li>Abrigos de paño</li>
                <li>Pantalones de vestir</li>
            </ul>
        </div>
    
        <div className="footer-col">
            <h3>Últimas Novedades</h3>
            <ul>
                <li>Accesorios para playa</li>
                <li>Vestidos de fiesta</li>
                <li>Trajes de baño</li>
                <li>Chaquetas de verano</li>
            </ul>
        </div>
    
        <div className="copyright">
            <div className='footer-icons'>
            <i className= 'fab fa-facebook-square'></i>
            <i className= 'fab fa-instagram'></i>
            <i className= 'fas fa-envelope'></i>
            <i className= 'fab fa-whatsapp'></i>
            </div>
            <p>Copyright 2025 Todos los derechos reservados, esta página fue creada por Ailin Wuille Bille</p>
        </div>
    </section>
  )
}

export default Footer