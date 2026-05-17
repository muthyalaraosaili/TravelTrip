import {useState} from 'react'
import './index.css'

const Login = ({onLogin}) => {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const submitForm = e => {
    e.preventDefault()

    if (username === '') {
      setError('Enter username')
      return
    }

    if (password === '') {
      setError('Enter password')
      return
    }

    // sample login validation
    if (username === 'muthyalarao' && password === '12345') {
      setError('')
      onLogin()
    } else {
      setError('Invalid username or password')
    }
  }

  return (
    <div className='login-container'>
      <form className='login-card' onSubmit={submitForm}>
        <h1 className='login-heading'>Travel Trip</h1>

        <p className='login-text'>Login to continue</p>

        <label>Username</label>

        <input
          type='text'
          className='login-input'
          placeholder='Enter username'
          value={username}
          onChange={e => setUsername(e.target.value)}
        />

        <label>Password</label>

        <input
          type='password'
          className='login-input'
          placeholder='Enter password'
          value={password}
          onChange={e => setPassword(e.target.value)}
        />

        {error && <p className='login-error'>{error}</p>}

        <button type='submit' className='login-btn'>
          Login
        </button>
      </form>
    </div>
  )
}

export default Login
