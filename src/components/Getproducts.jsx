import axios from "axios"
import React, {useState, useEffect} from "react"
import { useNavigate} from "react-router-dom"
import Carousel from "./Carousel"

const Getproducts = () =>{
// define 3 states for getting products
const [loading, setLoading] = useState("")
const [products, setProducts] = useState([])
const [error, setError] = useState("")

// state for the text types in the serach box 
const[search,setSearch]=useState("")

// which category is curentr selected 
const [selectedCategory,setSelectedCategory]=useState("All")

// how many products are visible right now
const [visibleCount, setVisibleCount]=useState(8)

let navigate = useNavigate();

// fucntion to get products
const fetchallproducts = async() =>{
setLoading("Fetching products...")
try {
const response = await axios.get("https://bullet.alwaysdata.net/getproducts")
setProducts(response.data)
setLoading("")
} catch (error) {
setError(error.message)
setLoading("")
}
}

// call the function
useEffect(()=>{
fetchallproducts()
}, [])

// keep only the products that match the search text 
const filteredProducts=products.filter((item)=>
item.product_name.toLowerCase().includes(search.toLowerCase())&&
(selectedCategory==="All"||item.category=== selectedCategory))
console.log(products)

// onlythe first visiblecount products of the filtered list 
const visibleProducts=filteredProducts.slice(0, visibleCount)

const imagepath="https://bullet.alwaysdata.net/static/images/" 

// unique list of categories
const categories=[...new Set(products.map((item)=>item.category))]
return(
<div className="container-fluid">
  {/* carousel goes here */}
  <Carousel />
<section className="row container-fluid">
<h1 className="text-center text-primary">Available products</h1>
{/* search box */}
<div className="row justify-content-center mb-3">
  <div className="col-md-6">
    <input type="text" 
    className="form-control"
    placeholder="Search products..."
    value={search}
    onChange={(e)=>setSearch(e.target.value)}
     />
  </div>
</div>
{/* category buttons */}
<div className="row justify-content-center mb-4">
  <div className="col-md-6 text-center">
 <button 
 className="btn btn-outline-info m-1"
 onClick={()=> setSelectedCategory("All")}
 >
 All
 </button>
 {categories.map((cat)=>(
  <button
  key={cat}
  className="btn btn-outline-info m-1"
  onClick={()=> setSelectedCategory(cat)}
  >
{cat}
  </button>
 ))}
  </div>
</div>
{visibleProducts.map(singleproduct=>(
  <div className="col-md-3 mb-2" key={singleproduct.product_id}>
  <div className="card shadow" >
    <img src={imagepath + singleproduct.product_photo} alt="" height={500} />
    <div className="card-body">
      <h4>{singleproduct.product_name}</h4>
      <p>{singleproduct.description}</p>
      <span className="badge bg-danger">{singleproduct.category}</span>
      <br />
      <b className="text-success">Ksh {singleproduct.price}</b>
      <br />
      <p>{singleproduct.farm_location}</p>
      <br />
      <p>{singleproduct.quantity}</p>
      <br />
      <button className="btn btn-primary w-100" onClick={()=>navigate("/makepayments",{state:{singleproduct}})}>Purchase Now</button>
    </div>
  </div>
  </div>
))}

{/* load more button  */}
{visibleCount<filteredProducts.length &&(
  <div className="text-center mb-4">
  <button
  className="btn btn-info px-5"
  onClick={()=>setVisibleCount(visibleCount + 8)}
  >
  Load More
  </button>
  </div>
)}
{filteredProducts.length===0  && (
  <p className="text-center text-danger">No products found</p>
)}
</section>
</div>
)
}
export default Getproducts