import React, { useState } from 'react'
import "./Search.css"

function Search({onSearch}) {//agregado el onsearch como prop de productlist

    const [buscarTermino, setBuscarTermino] = useState("");// copiado a prodlist

    const handleBuscarChange = (e) => {//copiado a prodlist
        const termino = e.target.value;
        setBuscarTermino(termino)
        onSearch(termino)
    }

  return (
    <section className='search'>
        <input type="search"
        placeholder= "Buscar"
        className='search-bar'
        value={buscarTermino}
        onChange={handleBuscarChange}
        />
    </section> //copiado a productlist debajo de todas las colecciones
  )
}

export default Search
