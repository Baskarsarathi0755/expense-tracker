function Card(props) {
  return (
    <div>
      <h3>{props.title}</h3>
      <h2>{props.amount}</h2>
    </div>
  )
}

export default Card