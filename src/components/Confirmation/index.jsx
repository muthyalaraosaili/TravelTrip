import './index.css'

const Confirmation = ({tripData, onCancel, onConfirm}) => {
  const {
    name,
    startLocation,
    endLocation,
    startDate,
    endDate,
    adults,
    children,
    infants,
    assistanceNeeded,
    assistanceType,
  } = tripData

  const assistanceText = assistanceNeeded
    ? assistanceType || 'Yes'
    : 'No'

  return (
    <div className="confirmation-container">
      <h1 className="heading">Confirmation</h1>

      <div className="details-card">
        <p>
          <span>Name:</span> {name}
        </p>
        <p>
          <span>Start Location:</span> {startLocation}
        </p>
        <p>
          <span>End Location:</span> {endLocation}
        </p>
        <p>
          <span>Start Date:</span> {startDate}
        </p>
        <p>
          <span>End Date:</span> {endDate}
        </p>
        <p>
          <span>Adults:</span> {adults}
        </p>
        <p>
          <span>Children:</span> {children}
        </p>
        <p>
          <span>Infants:</span> {infants}
        </p>
        <p>
          <span>Travel Assistance:</span> {assistanceText}
        </p>
      </div>

      <div className="buttons">
        <button className="cancel-btn" type="button" onClick={onCancel}>
          Cancel
        </button>
        <button className="confirm-btn" type="button" onClick={onConfirm}>
          Confirm
        </button>
      </div>
    </div>
  )
}

export default Confirmation
