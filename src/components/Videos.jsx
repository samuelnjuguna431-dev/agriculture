import React from 'react'

const Videos = () => {
  return (
    <div className='container mt-5'>
      {/* section 1 */}
     <h2 className='text-center text-succcess mb-4'>Farming Tutorials</h2>
     <section className="row">
      {/* child 1 goes here */}
      <div className="col-md-4 mb-4">
    <video className='w-100 rounded-1 shadow' style={{height:"220px",objectFit:"cover"}}
    controls>
      <source src='/videos/VID_20261010_133923.mp4' type='video/mp4'/>
    </video>
    <h5 className='mt-2 text-center'>Farming Basics</h5>
    <p className='text-center text-muted'>
    Learn how to get started with farming from home and getting more efficient practices, inorder to maximize your yield.
    </p>
      </div>
      {/* child 2 goes here */}
      <div className="col-md-4 mb-4">
      <video className='w-100 rounded-1 shadow' style={{height:"220px",objectFit:"cover"}}
    controls>
      <source src='/videos/VID_20261026_105238.mp4' type='video/mp4'/>
    </video>
     <h5 className='mt-2 text-center'>Crop Harvesting</h5>
    <p className='text-center text-muted'>
    Discover how people harvest their crops and the best practices for maximizing yield.
    </p>
      </div>
      {/* child 3 goes here */}
      <div className="col-md-4 mb-4">
     <video className='w-100 rounded-1 shadow' style={{height:"220px",objectFit:"cover"}}
    controls>
      <source src='/videos/VID_20261012_174924.mp4' type='video/mp4'/>
    </video>
     <h5 className='mt-2 text-center'>Smart Spraying</h5>
    <p className='text-center text-muted'>
    Explore smart spraying with us so that you can basic tips on how to apply pesticides effectively.
    </p>
      </div>
       {/* child 4 goes here */}
      <div className="col-md-4 mb-4">
     <video className='w-100 rounded-1 shadow' style={{height:"220px",objectFit:"cover"}}
    controls>
      <source src='/videos/VID_20261125_183255.mp4' type='video/mp4'/>
    </video>
     <h5 className='mt-2 text-center'>Smart Crops & healthy products</h5>
    <p className='text-center text-muted'>
    Explore smart cropping techniques and learn how to grow healthier products.
    </p>
      </div>
       {/* child 5 goes here */}
      <div className="col-md-4 mb-4">
     <video className='w-100 rounded-1 shadow' style={{height:"220px",objectFit:"cover"}}
    controls>
      <source src='/videos/VID_20261125_183312.mp4' type='video/mp4'/>
    </video>
     <h5 className='mt-2 text-center'>Healthy cabbages</h5>
    <p className='text-center text-muted'>
    Healthy cabbages in plenty get tips on how to have of your own and grow them successfully.
    </p>
      </div>
         {/* child 6 goes here */}
      <div className="col-md-4 mb-4">
     <video className='w-100 rounded-1 shadow' style={{height:"220px",objectFit:"cover"}}
    controls>
      <source src='/videos/VID_20261125_183210.mp4' type='video/mp4'/>
    </video>
     <h5 className='mt-2 text-center'>Smart and fertile farm</h5>
    <p className='text-center text-muted'>
    Learn about smart and fertile farming practices to maximize your agricultural potential.
    </p>
      </div>
     </section>
     {/* end of section 1 */}
     <hr className='my-5'/>
     {/* section 2 */}
     {/* NB: You can copy paste section 1 and paste it here */}
    </div>
  )
}

export default Videos