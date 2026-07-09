import {useState} from 'react'
import './index.css'

const Login = ({onLogin}) => {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const submitForm = e => {
    e.preventDefault()

    if (username === '') {
      setError('Please enter username')
      return
    }

    if (password === '') {
      setError('Please enter password')
      return
    }

    if (username === 'muthyalarao' && password === '12345') {
      setError('')
      onLogin()
    } else {
      setError('Invalid username or password')
    }
  }

  return (
    <div className="login-container">
      <form className="login-card" onSubmit={submitForm}>
        <h1 className="login-heading">Travel Trip</h1>

        <p className="login-text">Login to continue</p>

        {/* Demo Credentials */}
        <div className="demo-credentials">
          <h3>Demo Credentials</h3>

          <div className="credential-row">
            <span className="credential-label">Username:</span>
            <span className="credential-value">muthyalarao</span>
          </div>

          <div className="credential-row">
            <span className="credential-label">Password:</span>
            <span className="credential-value">12345</span>
          </div>
        </div>

        <label htmlFor="username" className="login-label">
          Username
        </label>

        <input
          id="username"
          type="text"
          className="login-input"
          placeholder="Enter username"
          value={username}
          onChange={e => setUsername(e.target.value)}
        />

        <label htmlFor="password" className="login-label">
          Password
        </label>

        <input
          id="password"
          type="password"
          className="login-input"
          placeholder="Enter password"
          value={password}
          onChange={e => setPassword(e.target.value)}
        />

        {error && <p className="login-error">{error}</p>}

        <button type="submit" className="login-btn">
          Login
        </button>
      </form>
    </div>
  )
}

export default Login