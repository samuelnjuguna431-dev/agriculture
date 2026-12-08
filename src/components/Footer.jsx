import React from 'react'

const Footer = () => {
  return (
    <div className='mt-3'>
      <section className="row bg-danger p-4">
        <div className='col-md-4'>
          <h2 className='text-success'>About Us</h2>
          <p>
            We give quality products at affordable prices. We ara committed to ensuring that our customers get the best products and served well.
          </p>
          </div>
        <div className="col-md-4">
          <h2 className='text-success'>Contact Us</h2>
          <input type="email" className="form-control" placeholder="Enter your email" /><br />
          <textarea className="form-control" placeholder="Leave your message"></textarea><br/>
          <button className="btn btn-success w-100">Send Message</button>
            </div>
        <div className="col-md-4">
          <h2 className='text-light'>Stay connected</h2>
          <a href="https://facebook.com">
         <img src="/images/facebook.jpg" className='m-2' alt=""  width={150}/>
         </a>
         <a href="https://instagram.com">
         <img src="/images/instagram.jpg" className='m-2' alt="" width={100}/>
        </a>
         <a href="https://x.com">
         <img src="/images/x.jpg" alt="" width={100}/>
          </a>
          </div>
      </section>
     <footer className='bg-primary p-3 text-center text-dark'>
<b className='text-light'>Developed by Samuel © 2026.</b>
     </footer>

    </div>
  )
}

export default Footer