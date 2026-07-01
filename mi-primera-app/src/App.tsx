import './App.css'

function App() {
  const cursos = [
    {id: 1, nombre: 'Matematica'},
    {id: 2, nombre: 'Inglés'}
  ]
   return (
    <>
      {cursos.map(c => (
        <div>
          {c.id} - {c.nombre}
        </div>
      ))}
    </>
  )
}

export default App
