import './index.css'

const Guests = ({tripData, updateTripData, onPrevious, onNext}) => {
  const {adults, children, infants} = tripData

  const updateAdults = value => {
    if (value < 1) return
    updateTripData('adults', value)
  }

  const updateChildren = value => {
    if (value < 0) return
    updateTripData('children', value)
  }

  const updateInfants = value => {
    if (value < 0) return
    updateTripData('infants', value)
  }

  return (
    <div className="guests-container">
      <h1 className="heading">Guests</h1>

      <div className="guest-card">
        <div>
          <h3>Adults</h3>
          <p>Age 13 or above</p>
        </div>

        <div className="count-container">
          <button onClick={() => updateAdults(adults - 1)}>-</button>
          <p>{adults}</p>
          <button onClick={() => updateAdults(adults + 1)}>+</button>
        </div>
      </div>

      <div className="guest-card">
        <div>
          <h3>Children</h3>
          <p>Age 2-12</p>
        </div>

        <div className="count-container">
          <button onClick={() => updateChildren(children - 1)}>-</button>
          <p>{children}</p>
          <button onClick={() => updateChildren(children + 1)}>+</button>
        </div>
      </div>

      <div className="guest-card">
        <div>
          <h3>Infants</h3>
          <p>Below 2 years</p>
        </div>

        <div className="count-container">
          <button onClick={() => updateInfants(infants - 1)}>-</button>
          <p>{infants}</p>
          <button onClick={() => updateInfants(infants + 1)}>+</button>
        </div>
      </div>

      <div className="buttons">
        <button className="previous-btn" type="button" onClick={onPrevious}>
          Previous
        </button>

        <button className="next-btn" type="button" onClick={onNext}>
          Next
        </button>
      </div>
    </div>
  )
}

export default Guests
