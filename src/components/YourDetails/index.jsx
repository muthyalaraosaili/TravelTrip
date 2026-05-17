import {useState} from 'react'
import './index.css'

const YourDetails = ({tripData, updateTripData, onNext}) => {
  const [errors, setErrors] = useState({})

  const validateForm = () => {
    const validationErrors = {}

    if (tripData.name.trim() === '') {
      validationErrors.name = 'Enter your name'
    }

    if (tripData.startLocation.trim() === '') {
      validationErrors.startLocation = 'Enter your start location'
    }

    if (tripData.endLocation.trim() === '') {
      validationErrors.endLocation = 'Enter your end location'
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
    <div className="your-details-container">
      <h1 className="form-heading">Your Details</h1>

      <form className="form-container" onSubmit={onSubmit}>
        <label className="input-label" htmlFor="name">
          Name
        </label>
        <input
          id="name"
          className="input-field"
          type="text"
          placeholder="Enter name"
          value={tripData.name}
          onChange={e => updateTripData('name', e.target.value)}
        />
        {errors.name && <p className="error-message">{errors.name}</p>}

        <label className="input-label" htmlFor="startLocation">
          Start Location
        </label>
        <input
          id="startLocation"
          className="input-field"
          type="text"
          placeholder="Enter start location"
          value={tripData.startLocation}
          onChange={e => updateTripData('startLocation', e.target.value)}
        />
        {errors.startLocation && <p className="error-message">{errors.startLocation}</p>}

        <label className="input-label" htmlFor="endLocation">
          End Location
        </label>
        <input
          id="endLocation"
          className="input-field"
          type="text"
          placeholder="Enter end location"
          value={tripData.endLocation}
          onChange={e => updateTripData('endLocation', e.target.value)}
        />
        {errors.endLocation && <p className="error-message">{errors.endLocation}</p>}

        <button className="next-button" type="submit">
          Next
        </button>
      </form>
    </div>
  )
}

export default YourDetails
