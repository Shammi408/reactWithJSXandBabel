import { useEffect, useState, useRef } from 'react'

import './App.css'

function App() {
  const [title, setTitle] = useState("Previous") //react title state
  const [count, setCount] = useState(-2) // react count state
  //-2 (on first render) useEffect runs twice in Strict Mode in dev environment
  // Refs for vanilla (non-react) counter and DOM node
  const vCount = useRef(0);
  const vCountNode = useRef(null);

  // Ref for React counter so we can create a unique title each click
  const rCount = useRef(0);

  // Vanilla JS button handler — updates document.title and the DOM directly
  function changeVanillaTitle() {
    vCount.current += 1;
    document.title = `Vanilla: ${vCount.current}`;

    if (vCountNode.current) {
      vCountNode.current.innerText = `Total Vanilla Changes: ${vCount.current}`;
    }
  }
  function changeTitle(title){ // when react title button is clicked
    rCount.current += 1;
    setTitle(`React: ${rCount.current}`);
  }
  useEffect(() => {
    document.title = title;
    setCount((count) => count + 1) 
  },[title])

  return (
    <>
      <div>
        <h3>Vanilla JS Title</h3>
        <p ref={vCountNode}>Total Vanilla Changes: 0</p>
        <button onClick={changeVanillaTitle}>Change Title (Vanilla JS)</button>
      </div>
      <div>
        <h3>React Title</h3>
        <p>Total React Changes: {count}</p>
        <button onClick={changeTitle}>Change Title (React)</button>
      </div>
    </>
  )
}

export default App
