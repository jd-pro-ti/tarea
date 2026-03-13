import {useEffect, useState} from 'react'

function Sidi() {
  const [datos, setDatos]= useState(null);

  useEffect(()=>{
    console.log("useEffect", datos)
  },[datos])

  const actualizarDatos =()=>{
    setDatos("datos actualizados")
  }

  return (
    <div className='text-black'>
      <h2>Componentes</h2>
      <button 
      className='bg-blue-500 text-white px-4 py-2 rounded'
      onClick={actualizarDatos}>Actualizar Datos</button>
    </div>
  )
}

export default Sidi