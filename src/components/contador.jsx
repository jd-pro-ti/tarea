import React, { useState } from 'react'

export const Contador = () => {
    const [contador, setContador] = useState(0)


    return (
        <div className="text-center">
            <h1 className="text-5xl font-bold text-black">
                Contador: {contador}
            </h1>
            <button 
                onClick={() => setContador(contador + 1)}
                className="mt-4 px-4 py-2 bg-blue-500 text-white rounded"
            >
                Incrementar
            </button>
            <button 
                onClick={() => setContador(contador - 1)}
                className="mt-4 px-4 py-2 bg-blue-500 text-white rounded"
            >
                Decrementar
            </button>
            <button 
                onClick={() => setContador(0)}
                className="mt-4 px-4 py-2 bg-blue-500 text-white rounded"
            >
                Resetear
            </button>
        </div>
    )
}