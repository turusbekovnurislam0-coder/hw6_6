import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import axios from 'axios'
import './detail.scss'
import { cartStore } from '../../store/store'

const DetailPage = () => {
  const [product, setProduct] = useState(null)
  const { id } = useParams()
  const navigate = useNavigate()
  const addCart = cartStore(state => state.addCart)

  useEffect(() => {
    axios.get(`https://fakestoreapi.com/products/${id}`)
      .then(res => setProduct(res.data))
      .catch(err => console.log(err))
  }, [id])

  if (!product) return <div>Loading...</div>

  return (
    <div className="detail-page">
      <h1>{product.title}</h1>
      <p>{product.description}</p>
      <p>${product.price}</p>
      <button onClick={() => addCart(product)}>Add to Cart</button>
      <button onClick={() => navigate(-1)}>Go Back</button>
    </div>
  )
}

export default DetailPage
