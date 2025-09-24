import { useParams } from 'react-router-dom'

export default function OrderDetail() {
  const { orderId } = useParams()
  return (
    <div>
      <h1>Order Detail</h1>
      <p>Order id: {orderId}</p>
    </div>
  )
}




