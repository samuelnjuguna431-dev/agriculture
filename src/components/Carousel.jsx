import React from 'react'

const Carousel = () => {
  return (
    <div id="carouselExampleAutoplaying" class="carousel slide" data-bs-ride="carousel">
  <div class="carousel-inner">
    <div class="carousel-item active">
      <img src="images/IMG_20260919_172137_600.jpg" class="d-block w-100" alt="..." height={850} width={600}/>
    </div>
    <div class="carousel-item">
      <img src="public\images\IMG_20261021_181341_394.jpg" class="d-block w-100" alt="..."  height={850} width={600}/>
    </div>
    <div class="carousel-item">
      <img src="images/IMG_20261114_124834_869.jpg" class="d-block w-100" alt="..."  height={850} width={600}/>
    </div>
     <div class="carousel-item">
      <img src="/images/IMG_20261114_124841_355.jpg" class="d-block w-100" alt="..."  height={850} width={600}/>
    </div>
     <div class="carousel-item">
      <img src="images/IMG_20261113_180311_386.jpg" class="d-block w-100" alt="..."  height={850} width={600}/>
    </div>
  </div>
  <button class="carousel-control-prev" type="button" data-bs-target="#carouselExampleAutoplaying" data-bs-slide="prev">
    <span class="carousel-control-prev-icon bg-danger" aria-hidden="true"></span>
    <span class="visually-hidden">Previous</span>
  </button>
  <button class="carousel-control-next" type="button" data-bs-target="#carouselExampleAutoplaying" data-bs-slide="next">
    <span class="carousel-control-next-icon bg-danger" aria-hidden="true"></span>
    <span class="visually-hidden">Next</span>
  </button>
</div>
  )
}

export default Carousel