import React from 'react'
import bootstrap from 'bootstrap/dist/css/bootstrap.min.css';

function Navbar() {
  return (
    <nav class="navbar bg-dark border-bottom border-body navbar-expand-lg bg-body-tertiary" data-bs-theme="dark" >
  <div class="container-fluid">
    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
      <span class="navbar-toggler-icon"></span>
    </button>
    <div class="collapse navbar-collapse" id="navbarNav">
      <ul class="navbar-nav">
        <li class="nav-item">
          <a class="nav-link" href="/">Főoldal</a>
        </li>
        <li class="nav-item">
          <a class="nav-link" href="/jatekosok">Játékosok</a>
        </li>
        <li class="nav-item">
          <a class="nav-link" href="/ujjatekos">Új játékos</a>
        </li>
      </ul>
    </div>
  </div>
</nav>
  );
}

export default Navbar;