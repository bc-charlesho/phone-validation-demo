import { useState } from 'react';
import IntlTelInput from 'intl-tel-input/react';
import 'intl-tel-input/build/css/intlTelInput.css';
import './PhoneField.css';

function PhoneField() {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [normalizedNumber, setNormalizedNumber] = useState<string | null>(null);
  const [isValid, setIsValid] = useState<boolean>(false);
  const [validationError, setValidationError] = useState<string | null>(null);

  const handleVerify = () => {
    if (!phoneNumber) {
      setNormalizedNumber(null);
      setValidationError('Phone Number is required');
      return;
    }
    
    if (isValid) {
      // The phoneNumber from onChangeNumber is already in E.164 format
      setNormalizedNumber(phoneNumber);
      setValidationError(null);
    } else {
      setNormalizedNumber(null);
      setValidationError('Invalid phone number');
    }
  };

  return (
    <div style={{ maxWidth: '400px', margin: '0 auto', padding: '20px' }}>
      <div style={{ marginBottom: '20px' }}>
        <label htmlFor="phone" style={{ display: 'block', marginBottom: '8px', fontWeight: '500' }}>
          Phone Number
        </label>
        <div style={{ marginBottom: '10px' }}>
          <IntlTelInput
            initialValue=""
            onChangeNumber={setPhoneNumber}
            onChangeValidity={setIsValid}
            initOptions={{
              initialCountry: 'us',
              loadUtils: () => import('intl-tel-input/utils'),
            }}
          />
        </div>
        <button 
          onClick={handleVerify}
          className="button"
          type="button"
          style={{
            padding: '8px 16px',
            fontSize: '16px',
            backgroundColor: '#2196F3',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
            fontWeight: '500',
          }}
        >
          Validate
        </button>
      </div>

      {(normalizedNumber || validationError) && (
        <div style={{
          marginTop: '20px',
          padding: '15px',
          backgroundColor: validationError ? 'rgba(217, 48, 37, 0.1)' : 'rgba(100, 108, 255, 0.1)',
          borderRadius: '8px',
          border: validationError ? '1px solid rgba(217, 48, 37, 0.4)' : '1px solid rgba(100, 108, 255, 0.3)'
        }}>
          {validationError ? (
            <span style={{ color: '#d93025' }}>
              {validationError}
            </span>
          ) : (
            <>
              <strong style={{ display: 'block', marginBottom: '8px' }}>
                Normalised Phone Number (E.164):
              </strong>
              <code style={{
                fontSize: '1.1em',
                color: '#646cff',
                fontFamily: 'monospace'
              }}>
                {normalizedNumber}
              </code>
            </>
          )}
        </div>
      )}
    </div>
  );
}

export default PhoneField;
