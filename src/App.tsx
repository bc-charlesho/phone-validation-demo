import './App.css'
import PhoneField from './components/PhoneField'

function App() {
  return (
    <>
      <h2 style={{ textAlign: 'left', maxWidth: '600px', margin: '0 auto 20px' }}>Features</h2>
      <ul style={{ textAlign: 'left', maxWidth: '600px', margin: '0 auto 30px' }}>
        <li>Uses the <a href="https://intl-tel-input.com/" target="_blank" rel="noopener noreferrer">intl-tel-input plugin</a></li>
        <li>Provides a country code drop down with nice flags to represent different countries</li>
        <li>Ensures a valid phone number is entered</li>
        <li>Normalises the user input that could include spaces, parentheses, dashes into E.164 format to be persisted in the backend</li>
      </ul>
      <p style={{ color: '#888', marginBottom: '30px' }}>
        Enter a phone number and click "Validate" to see the E.164 format
      </p>
      <PhoneField />
    </>
  )
}

export default App
