import axios from "axios"
import { useState } from "react"
import { useLocation} from "react-router-dom"
const Makepayments=()=>{
  const{singleproduct}=useLocation().state || {}
const imagepath="https://bullet.alwaysdata.net/static/images/" 

// declare three states for posting data 
const[loading,setLoading]=useState("")
const[success,setSuccess]=useState("")
const[error,setError]=useState("")

const[phone,setPhone]=useState("")

// function for mpesa payment 
const handleSubmit=async(e)=>{
  e.preventDefault()
  setLoading("Please wait...")

  // create digital empty envelope
  const envelope=new FormData()
  envelope.append("phone",phone)
  envelope.append("amount",singleproduct.price)

  try {
    const response= await axios.post("https://bullet.alwaysdata.net/mpesa_payment",envelope)
    setSuccess(response.data.message)
    setLoading("")
  } catch (error) {
    setError(error.message)
    setLoading("")
  }
}

  return(
    <section className="justify-content-center row">
      <div className="col-md-6 p-4 card shadow">
         <img src={imagepath + singleproduct.product_photo} alt="" height={500} />
        <h4>{singleproduct.product_name}</h4>
        <p>{singleproduct.description}</p>
        <span className="badge btn btn-success w-100 text-start">{singleproduct.category}</span>
        <b className="text-warning">{singleproduct.price}</b>
      <p>{singleproduct.farm_location}</p>
      <b className="text-success">{singleproduct.quantity}</b>
        {/* bind the states here */}
        <h1 className="text-info">{loading}</h1>
        <h1 className="text-success">{success}</h1>
        <h1 className="text-danger">{error}</h1>

        <form action="" onSubmit={handleSubmit}>
       <input type="number" className="form-control" placeholder="Enter
        phone 254*********" onChange={(e)=>setPhone(e.target.value)}/>
       <br />
       <button type="submit" className="btn btn-primary text-center text-dark">Make Payment</button>
       </form>
      </div>
    </section>
  )
}
export default Makepayments