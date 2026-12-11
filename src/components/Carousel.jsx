import React from 'react'

const Carousel = () => {
  return (
    <div id="carouselExampleAutoplaying" className="carousel slide" data-bs-ride="carousel">
  <div className="carousel-inner">
    <div className="carousel-item active">
      <img src="images/im2.jpg"  alt="..." height={700} className='w-100'/>
    </div>
    <div className="carousel-item">
      <img src="images/im3.jpg"  alt="..."  height={700} className='w-100'/>
    </div>
    <div className="carousel-item">
      <img src="images/IMG_20261114_124834_869.jpg"  alt="..."  height={700} className='w-100'/>
    </div>
     <div className="carousel-item">
      <img src="images/IMG_20261114_124841_355.jpg"  alt="..."  height={700} className='w-100'/>
    </div>
     <div className="carousel-item">
      <img src="images/IMG_20261113_180311_386.jpg"  alt="..."  height={700} className='w-100'/>
    </div>
  </div>
  <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleAutoplaying" data-bs-slide="prev">
    <span className="carousel-control-prev-icon bg-danger" aria-hidden="true"></span>
    <span className="visually-hidden">Previous</span>
  </button>
  <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleAutoplaying" data-bs-slide="next">
    <span className="carousel-control-next-icon bg-danger" aria-hidden="true"></span>
    <span className="visually-hidden">Next</span>
  </button>
</div>
  )
}

export default Carousel