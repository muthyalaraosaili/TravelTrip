import {useState} from 'react'
import './index.css'

const DateSelection = ({tripData, updateTripData, onPrevious, onNext}) => {
  const [errors, setErrors] = useState({})

  const validateForm = () => {
    const validationErrors = {}

    if (tripData.startDate === '') {
      validationErrors.startDate = 'Select start date'
    }

    if (tripData.endDate === '') {
      validationErrors.endDate = 'Select end date'
    }

    if (
      tripData.startDate !== '' &&
      tripData.endDate !== '' &&
      tripData.endDate < tripData.startDate
    ) {
      validationErrors.endDate = 'The end date cannot be less than the start date'
    }

    setErrors(validationErrors)
    return Object.keys(validationErrors).length === 0
  }

  const onSubmit = event => {
    event.preventDefault()
    if (validateForm()) {
      onNext()
    }
  }

  return (
    <div className="date-selection-container">
      <h1 className="form-heading">Date Selection</h1>

      <form className="form-container" onSubmit={onSubmit}>
        <label className="input-label" htmlFor="startDate">
          Start Date
        </label>

        <input
          id="startDate"
          type="date"
          className="input-field"
          value={tripData.startDate}
          onChange={e => updateTripData('startDate', e.target.value)}
        />
        {errors.startDate && <p className="error-message">{errors.startDate}</p>}

        <label className="input-label" htmlFor="endDate">
          End Date
        </label>

        <input
          id="endDate"
          type="date"
          className="input-field"
          value={tripData.endDate}
          onChange={e => updateTripData('endDate', e.target.value)}
        />
        {errors.endDate && <p className="error-message">{errors.endDate}</p>}

        <div className="button-container">
          <button className="previous-button" type="button" onClick={onPrevious}>
            Previous
          </button>

          <button className="next-button" type="submit">
            Next
          </button>
        </div>
      </form>
    </div>
  )
}

export default DateSelection
