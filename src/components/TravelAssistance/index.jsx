import './index.css'

const TravelAssistance = ({tripData, updateTripData, onPrevious, onNext}) => {
  const {assistanceNeeded, assistanceType} = tripData

  const handleCheckbox = () => {
    updateTripData('assistanceNeeded', !assistanceNeeded)
    if (assistanceNeeded) {
      updateTripData('assistanceType', '')
    }
  }

  return (
    <div className="travel-container">
      <h1 className="heading">Travel Assistance</h1>

      <div className="checkbox-container">
        <input
          id="assistance"
          type="checkbox"
          checked={assistanceNeeded}
          onChange={handleCheckbox}
        />

        <label htmlFor="assistance">
          Travel assistance needed
        </label>
      </div>

      {assistanceNeeded && (
        <select
          className="select-input"
          value={assistanceType}
          onChange={e => updateTripData('assistanceType', e.target.value)}
        >
          <option value="">Select Assistance</option>
          <option value="Wheel Chair">Wheel Chair</option>
          <option value="Medical Support">Medical Support</option>
          <option value="Special Seat">Special Seat</option>
          <option value="Airport Assistance">Airport Assistance</option>
        </select>
      )}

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

export default TravelAssistance
