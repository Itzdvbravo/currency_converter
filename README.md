# Universal Unit Converter

A modern, feature-rich unit converter application built with HTML, CSS, and JavaScript. Convert between various metric units and currencies with real-time exchange rates.

## Features

### 📏 Metric Conversions
- **Length**: meter, kilometer, centimeter, millimeter, mile, yard, foot, inch
- **Weight**: kilogram, gram, pound, ounce, ton, stone
- **Temperature**: Celsius, Fahrenheit, Kelvin
- **Volume**: liter, milliliter, gallon, quart, pint, cup, fluid ounce
- **Area**: square meter, square kilometer, square mile, acre, hectare, square foot, square inch
- **Time**: second, minute, hour, day, week, month, year
- **Speed**: meter per second, kilometer per hour, mile per hour, foot per second, knot

### 💱 Currency Converter
- Real-time exchange rates using ExchangeRate-API
- Support for 15+ major currencies (USD, EUR, GBP, JPY, INR, and more)
- Popular exchange rates display
- Quick currency pair selection

### 📊 Currency Charts
- Interactive line charts showing currency trends
- Historical data visualization (30 days)
- Multiple currency pair comparisons
- Built with Chart.js

### 📜 Conversion History
- Automatic saving of all conversions
- Timestamp tracking
- Easy history management
- Local storage persistence

### 🎨 Modern Design
- Beautiful gradient backgrounds
- Smooth animations and transitions
- Responsive design for all devices
- Intuitive tab-based navigation
- Quick conversion buttons

## How to Use

1. **Open the Application**
   - Simply open `index.html` in your web browser
   - No installation or build process required

2. **Metric Conversions**
   - Select the conversion type (length, weight, temperature, etc.)
   - Enter a value in the "from" field
   - Select units for both "from" and "to"
   - The result will be calculated automatically
   - Use the swap button (⇅) to reverse the conversion
   - Click quick conversion buttons for common conversions

3. **Currency Converter**
   - Switch to the "Currency Converter" tab
   - Enter an amount
   - Select source and target currencies
   - Real-time conversion will be displayed
   - Click on popular rates to quickly set currency pairs

4. **Currency Charts**
   - Go to the "Currency Charts" tab
   - Select base and target currencies
   - Click "Load Chart" to view historical trends
   - Interactive chart with hover tooltips

5. **History**
   - View all your conversions in the "History" tab
   - See conversion type and timestamp
   - Clear history when needed

## Technical Details

### APIs Used
- **ExchangeRate-API**: Free tier for real-time currency exchange rates
  - Endpoint: `https://api.exchangerate-api.com/v4/latest/USD`
  - No API key required for basic usage

### Libraries
- **Chart.js**: For currency trend visualization
  - CDN: `https://cdn.jsdelivr.net/npm/chart.js`

### Browser Compatibility
- Modern browsers (Chrome, Firefox, Safari, Edge)
- Requires JavaScript enabled
- No server-side dependencies

### Data Storage
- Uses browser localStorage for conversion history
- No data sent to external servers (except API calls for exchange rates)

## File Structure

```
├── index.html      # Main HTML structure
├── styles.css      # All styling and animations
├── script.js       # Application logic and API integration
└── README.md       # This file
```

## Future Enhancements

Potential features that could be added:
- More conversion categories (energy, pressure, data storage, etc.)
- Favorites system for frequently used conversions
- Export history to CSV/JSON
- Dark mode toggle
- Multiple currency comparison
- Currency alerts/notifications
- Offline mode with cached rates

## License

This project is open source and available for educational purposes.

## Credits

- Exchange rates provided by [ExchangeRate-API](https://www.exchangerate-api.com/)
- Charts powered by [Chart.js](https://www.chartjs.org/)

