import {useState} from 'react'

import Login from '../Login/index.jsx'
import YourDetails from '../YourDetails/index.jsx'
import DateSelection from '../DateSelection/index.jsx'
import Guests from '../Guests/index.jsx'
import TravelAssistance from '../TravelAssistance/index.jsx'
import Confirmation from '../Confirmation/index.jsx'
import Success from '../Success/index.jsx'

import './index.css'

const steps = [
  'Your Details',
  'Date Selection',
  'Guests',
  'Travel Assistance',
  'Confirmation',
]

const initialData = {
  name: '',
  startLocation: '',
  endLocation: '',
  startDate: '',
  endDate: '',
  adults: 1,
  children: 0,
  infants: 0,
  assistanceNeeded: false,
  assistanceType: '',
}

const TripTravel = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [step, setStep] = useState(0)
  const [tripData, setTripData] = useState(initialData)

  const getTodayDateString = () => {
    const today = new Date()
    const year = today.getFullYear()
    const month = String(today.getMonth() + 1).padStart(2, '0')
    const day = String(today.getDate()).padStart(2, '0')
    return `${year}-${month}-${day}`
  }

  const todayDateString = getTodayDateString()

  const updateTripData = (key, value) => {
    setTripData(prev => {
      if (key === 'startDate' && value && value < todayDateString) {
        return prev
      }

      if (
        key === 'endDate' &&
        value &&
        prev.startDate &&
        value < prev.startDate
      ) {
        return prev
      }

      return {
        ...prev,
        [key]: value,
      }
    })
  }

  const resetTrip = () => {
    setStep(0)
    setTripData(initialData)
  }

  const onLogin = () => {
    setIsLoggedIn(true)
    resetTrip()
  }

  const onLogout = () => {
    setIsLoggedIn(false)
    resetTrip()
  }

  if (!isLoggedIn) {
    return <Login onLogin={onLogin} />
  }

  const renderComponent = () => {
    if (step === 0) {
      return (
        <YourDetails
          tripData={tripData}
          updateTripData={updateTripData}
          onNext={() => setStep(1)}
        />
      )
    }

    if (step === 1) {
      return (
        <DateSelection
          tripData={tripData}
          updateTripData={updateTripData}
          onPrevious={() => setStep(0)}
          onNext={() => setStep(2)}
        />
      )
    }

    if (step === 2) {
      return (
        <Guests
          tripData={tripData}
          updateTripData={updateTripData}
          onPrevious={() => setStep(1)}
          onNext={() => setStep(3)}
        />
      )
    }

    if (step === 3) {
      return (
        <TravelAssistance
          tripData={tripData}
          updateTripData={updateTripData}
          onPrevious={() => setStep(2)}
          onNext={() => setStep(4)}
        />
      )
    }

    if (step === 4) {
      return (
        <Confirmation
          tripData={tripData}
          onCancel={resetTrip}
          onConfirm={() => setStep(5)}
        />
      )
    }

    return <Success onBookNewTrip={resetTrip} />
  }

  return (
    <div className="travel-app">
      <div className="sidebar">
        <h1 className="logo">
          Travel <br />
          Trip
        </h1>

        <button className="logout-btn" type="button" onClick={onLogout}>
          Logout
        </button>

        <ul className="steps-container">
          {steps.map((item, index) => (
            <li
              key={item}
              className={
                index === step
                  ? 'step-item active-step'
                  : index < step
                  ? 'step-item completed-step'
                  : 'step-item'
              }
            >
              <span>{index < step ? '✓' : index + 1}</span>
              <p>{item}</p>
            </li>
          ))}
        </ul>
      </div>

      <div className="main-section">
        <div className={step === 5 ? 'success-card' : 'form-card'}>
          {renderComponent()}
        </div>
      </div>
    </div>
  )
}

export default TripTravel
