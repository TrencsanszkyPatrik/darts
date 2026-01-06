import React from 'react'
import { Link } from 'react-router-dom';

function Home() {
  return (
    <div class="container">
    <div class="position-absolute top-50 start-50 translate-middle">
      <h1 class="text-center">Főoldal</h1>
      <h2 class="text-center">Üdv az oldalon!</h2>
      <Link to="/jatekosok" class="btn btn-primary w-100" >  Tovább a játékosokhoz  </Link>
    </div>
    </div>
  )
}

export default Home