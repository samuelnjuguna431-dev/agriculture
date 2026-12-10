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
        <Link className="btn btn-info m-2 active" aria-current="page" to="/">Get products</Link>
        <Link className="btn btn-info m-2" to="/addproduct">Add products</Link>
        <Link className="btn btn-info m-2" to="/signin">Sign In</Link>
        <Link className="btn btn-info m-2" to="/signup">Sign Up</Link>
        <Link className="btn btn-info" to="/videos">Videos</Link>
      </div>
    </div>
  </div>
</nav>
  )
}

export default Navbar