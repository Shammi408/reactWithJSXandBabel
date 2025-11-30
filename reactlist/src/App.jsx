import './App.css'

function App() {
  const lists = ["React", "JavaScript", "CSS"]

  return (
    <>
      <div>
        <p>Elements in myList</p>
        <ul>
          {lists.map((ele)=>( 
            <li key={ele}>{ele}</li>
            ))}
        </ul>
      </div>
    </>
  )
}

export default App
