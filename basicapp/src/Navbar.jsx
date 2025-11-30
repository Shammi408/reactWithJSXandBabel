import React from 'react';          

function Navbar({active, setActive}) {

    return(
        <nav aria-label="Main navigation" style={{ display: "flex", gap: 8 }}>
      <button onClick={() => setActive("home")}>
        Home
      </button>

      <button onClick={() => setActive("about")}>
        About
      </button>

      <button onClick={() => setActive("contact")}>
        Contact
      </button>
    </nav>
    )
}
export default Navbar;