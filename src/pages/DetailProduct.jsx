import React from 'react'
import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import axios from 'axios'

const DetailProduct = () => {

  //recupero l'id dalla pagina
  const { id } = useParams()
  
  const [product, setProduct] = useState({})

  useEffect(() => {
    axios.get(`https://fakestoreapi.com/products/${id}`).then((resp) => {
    setProduct(resp.data)
  })
  }, [])


  return (
    <div className="container">
      <div className="row">
        <div className="col-12">
          <h1>{product.title}</h1>
          <img src={product.image} alt={product.title} />
          <p>{product.description}</p>
          <span>{product.price}</span>
        </div>
      </div>
    </div>
  )
}

export default DetailProduct
