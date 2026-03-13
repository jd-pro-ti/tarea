import {useEffect,useState} from 'react'
import Loading from './loading'

const Usuarios = () => {
    const [usuarios, setUsuarios] = useState([])
    const [error, setError] = useState(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await fetch('https://jsonplaceholder.typicode.com/users')
                if (!response.ok) {
                    throw new Error('Network response was not ok')
                }
                const data = await response.json()
                setUsuarios(data)
            } catch (error) {
                setError(error)
            } finally {
                setLoading(false)
            }
        }
        fetchData()
        console.log("render usuarios")
    }, [])

    return (
        <div className='text-black'>
            <h2 className='text-2xl font-bold'>Lista de Usuarios</h2>
            {loading && <Loading />}
            {error && <p className='text-2xl font-bold'>Error: {error.message}</p>}
            
            <ul>
                {usuarios.map(usuario => (
                    <li key={usuario.id}>{usuario.name}</li>
                ))}
            </ul>
        </div>
    )
}

export default Usuarios