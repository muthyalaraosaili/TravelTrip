import './index.css'

const Success = ({onBookNewTrip}) => {
  return (
    <div className="success-container">
      <img
        src="https://assets.ccbp.in/frontend/react-js/travel-trip-steps-successfully-completed-img.png"
        alt="success"
        className="success-img"
      />

      <h1 className="success-heading">Awesome!</h1>

      <p className="success-text">
        Your booking has been confirmed.
      </p>

      <button className="book-btn" type="button" onClick={onBookNewTrip}>
        Book New Trip
      </button>
    </div>
  )
}

export default Success
