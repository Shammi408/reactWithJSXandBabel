import './App.css'
import Navbar from './Navbar'
import React, { useState } from "react";

const pageStyles = {
  container: {
    padding: 20,
    borderRadius: 8,
    marginTop: 16,
    minHeight: "200px",
  },
  home: { background: "#f0f9ff", color: "#0366d6" },
  about: { background: "#fff7ed", color: "#b45309" },
  contact: { background: "#f0fff4", color: "#065f46" },
};

function Home() {
  return (
    <div style={{ ...pageStyles.container, ...pageStyles.home }}>
      <h2>Welcome to Home</h2>
    </div>
  );
}
function About() {
  return (
    <div style={{ ...pageStyles.container, ...pageStyles.about }}>
      <h2>About Us</h2>
      <p>Building a small SPA using React state and conditional rendering.</p>
    </div>
  );
}
function Contact() {
  return (
    <div style={{ ...pageStyles.container, ...pageStyles.contact }}>
      <h2>Contact Us</h2>
      <p>Email: hello@example.com · Phone: +91 98765 43210</p>
    </div>
  );
}



export default function App() {
  const [active, setActive] = useState("home");

  let content;
  if (active === "home") content = <Home />;
  else if (active === "about") content = <About />;
  else if (active === "contact") content = <Contact />;

  return (
    <div style={{ fontFamily: "system-ui, sans-serif", padding: 20 }}>
      <h1>Simple React SPA (state-based)</h1>

      <Navbar active={active} setActive={setActive} />
      {content}
    </div>
  )
}

