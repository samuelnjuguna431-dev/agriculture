import React from 'react'

const Navbar = () => {
  return (
    <nav class="navbar navbar-expand-lg bg-danger mb-3 sticky-top">
  <div class="container-fluid">
    <a class="navbar-brand text-warning" href="/">Njuguna's Farm
    <img src="images/IMG_20261021_181313_753.jpg" alt="" width={245} height={200}/>
    </a>
    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNavAltMarkup" aria-controls="navbarNavAltMarkup" aria-expanded="false" aria-label="Toggle navigation">
      <span class="navbar-toggler-icon"></span>
    </button>
    <div class="collapse navbar-collapse" id="navbarNavAltMarkup">
      <div class="navbar-nav">
        <a class="btn btn-info m-2 active" aria-current="page" href="/">Get products</a>
        <a class="btn btn-info m-2" href="/addproducts">Add products</a>
        <a class="btn btn-info m-2" href="/signin">Sign In</a>
        <a class="btn btn-info m-2" href='/signup'>Sign Up</a>
        <a class="btn btn-info" href='/videos'>Videos</a>
      </div>
    </div>
  </div>
</nav>
  )
}

export default Navbar