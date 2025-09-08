import Navbar from "../components/Navbar"
import axios from "axios"
import { useEffect, useState } from "react"
import { Link } from "react-router-dom"

const Products = () => {

  const [productsList, setProductsList] = useState([])

  useEffect(() => {
    axios.get('https://fakestoreapi.com/products').then((resp => {
      setProductsList(resp.data)
    }))
  }, [])


  return (
    <>
      <Navbar />
      <div className="container">
        <div className="row">
          <div className="col-12">
            <h1>I nostri prodotti</h1>
            <div className="row">
              {productsList.map((product) => {
                const { id, title, price, image, description } = product
                return (
                  <div key={id} className="col-md-4 mb-4">
                    <div className="card h-100">
                      <img src={image} className="card-img-top" alt={title} />
                      <div className="card-body">
                        <Link to={`./${id}`}><h5 className="card-title">{title}</h5></Link>
                        <p className="card-text">{price} €</p>
                        <p className="card-text text-muted">{description?.substring(0, 50)}...</p>
                      </div>
                    </div>
                  </div>
                       );
               })}
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default Products
