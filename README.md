# Phone Number Validation Demo

A React + TypeScript demo application showcasing international phone number input, validation, and E.164 format normalisation using the [intl-tel-input](https://intl-tel-input.com/) plugin.

The library can potentially be used to ensure a valid phone number is entered on the checkout page.

## Features

- **International phone input** with country selector and flag icons
- **Real-time validation** using the intl-tel-input's `isValidNumber()` method (validates number length)
- **E.164 format normalisation** - converts user input (with spaces, parentheses, dashes) to standardized E.164 format
- **User-friendly error messages** with visual feedback
- **Country code dropdown** with searchable country list and high-resolution flags

## Tech Stack

- **React 19** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **intl-tel-input** - International telephone input plugin

## Getting Started

### Prerequisites

- Node.js (version 18 or higher recommended)
- npm or yarn

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

### Build

```bash
npm run build
```

## How It Works

1. **Input**: Users enter their phone number with their preferred formatting
2. **Validation**: Click "Validate" to check if the number is valid
3. **Output**: 
   - If valid: displays the E.164 normalized format (e.g., `+12015550123`)
   - If invalid: shows an error message with clear visual feedback

## Project Structure

```
src/
├── components/
│   ├── PhoneField.tsx       # Main phone input component
│   └── PhoneField.css       # Component styles
├── App.tsx                   # Root component
├── index.css                # Global styles + intl-tel-input config
└── main.tsx                 # App entry point
```

## Key Implementation Details

- Uses `onChangeValidity` callback for automatic validation tracking
- Leverages `onChangeNumber` to get E.164 formatted output
- Loads utility scripts dynamically for number validation
- Default country set to US, configurable via `initOptions`

## License

MIT
