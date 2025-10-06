import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
      <div>
        <header>
          <h1>WanderWithMe</h1>
          <nav>
            <a href="#home">Home</a> 
            <a href="#about">About</a>
            <a href="#blog">Blog</a>
            <a href="#contact">Contact</a>
          </nav>
        </header>

        <section id="about">
        <h2>About Us</h2>
        <p>Welcome to WanderWithMe, your go-to platform for travel inspiration and tips!</p>
        </section>

        <section id ="blog">
          <h2> My Travel Blogs</h2>
          <h3>Exploring the Mountains</h3>
          <p>Join me on my journey as I hike through the breathtaking mountain ranges.</p>
          <h3>City Adventures</h3>
          <p>Discover the hidden gems and vibrant culture of urban landscapes.</p>
          <h3>Beach Escapes</h3>
          <p>Relax and unwind with my favorite beach destinations around the world.</p>       
        </section>

        <footer>
          <h2>Contact Us</h2>
          <p>If you have any questions or inquiries, feel free to reach out!</p>
          <p>Email: contact@wanderwithme.com </p>
          <p>Follow us on Instagram: @wanderwithme</p>
        </footer>
        </div>
      );
}

export default App
