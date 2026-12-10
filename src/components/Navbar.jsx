import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <nav className="navbar navbar-expand-lg bg-danger mb-3 sticky-top">
  <div className="container-fluid">
    <img src="images/im202.png" alt="" width={245} height={200}/>
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNavAltMarkup" aria-controls="navbarNavAltMarkup" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon"></span>
    </button>
    <div className="collapse navbar-collapse" id="navbarNavAltMarkup">
      <div className="navbar-nav">
        <a className="btn btn-info m-2 active" aria-current="page" href="/">Get products</a>
        <Link className="btn btn-info m-2" to="/addproduct">Add products</Link>
        <a className="btn btn-info m-2" href="/signin">Sign In</a>
        <a className="btn btn-info m-2" href='/signup'>Sign Up</a>
        <a className="btn btn-info" href='/videos'>Videos</a>
      </div>
    </div>
  </div>
</nav>
  )
}

export default Navbar