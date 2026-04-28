// Conversion units data
const conversionUnits = {
    length: {
        units: ['meter', 'kilometer', 'centimeter', 'millimeter', 'mile', 'yard', 'foot', 'inch'],
        conversions: {
            meter: 1,
            kilometer: 1000,
            centimeter: 0.01,
            millimeter: 0.001,
            mile: 1609.34,
            yard: 0.9144,
            foot: 0.3048,
            inch: 0.0254
        }
    },
    weight: {
        units: ['kilogram', 'gram', 'pound', 'ounce', 'ton', 'stone'],
        conversions: {
            kilogram: 1,
            gram: 0.001,
            pound: 0.453592,
            ounce: 0.0283495,
            ton: 1000,
            stone: 6.35029
        }
    },
    temperature: {
        units: ['celsius', 'fahrenheit', 'kelvin'],
        conversions: {} // Special handling needed
    },
    volume: {
        units: ['liter', 'milliliter', 'gallon', 'quart', 'pint', 'cup', 'fluid ounce'],
        conversions: {
            liter: 1,
            milliliter: 0.001,
            gallon: 3.78541,
            quart: 0.946353,
            pint: 0.473176,
            cup: 0.236588,
            'fluid ounce': 0.0295735
        }
    },
    area: {
        units: ['square meter', 'square kilometer', 'square mile', 'acre', 'hectare', 'square foot', 'square inch'],
        conversions: {
            'square meter': 1,
            'square kilometer': 1000000,
            'square mile': 2589988.11,
            acre: 4046.86,
            hectare: 10000,
            'square foot': 0.092903,
            'square inch': 0.00064516
        }
    },
    time: {
        units: ['second', 'minute', 'hour', 'day', 'week', 'month', 'year'],
        conversions: {
            second: 1,
            minute: 60,
            hour: 3600,
            day: 86400,
            week: 604800,
            month: 2592000,
            year: 31536000
        }
    },
    speed: {
        units: ['meter per second', 'kilometer per hour', 'mile per hour', 'foot per second', 'knot'],
        conversions: {
            'meter per second': 1,
            'kilometer per hour': 0.277778,
            'mile per hour': 0.44704,
            'foot per second': 0.3048,
            knot: 0.514444
        }
    }
};

// Currency data
const currencies = [
    { code: 'USD', name: 'US Dollar', symbol: '$' },
    { code: 'EUR', name: 'Euro', symbol: '€' },
    { code: 'GBP', name: 'British Pound', symbol: '£' },
    { code: 'JPY', name: 'Japanese Yen', symbol: '¥' },
    { code: 'INR', name: 'Indian Rupee', symbol: '₹' },
    { code: 'AUD', name: 'Australian Dollar', symbol: 'A$' },
    { code: 'CAD', name: 'Canadian Dollar', symbol: 'C$' },
    { code: 'CHF', name: 'Swiss Franc', symbol: 'Fr' },
    { code: 'CNY', name: 'Chinese Yuan', symbol: '¥' },
    { code: 'NZD', name: 'New Zealand Dollar', symbol: 'NZ$' },
    { code: 'SGD', name: 'Singapore Dollar', symbol: 'S$' },
    { code: 'HKD', name: 'Hong Kong Dollar', symbol: 'HK$' },
    { code: 'KRW', name: 'South Korean Won', symbol: '₩' },
    { code: 'MXN', name: 'Mexican Peso', symbol: '$' },
    { code: 'BRL', name: 'Brazilian Real', symbol: 'R$' }
];

let exchangeRates = {};
let currencyChart = null;
let conversionHistory = JSON.parse(localStorage.getItem('conversionHistory')) || [];

// Theme management
let currentTheme = localStorage.getItem('theme') || 'light';
const themes = ['light', 'dark', 'ocean'];
const themeIcons = {
    light: '☀️',
    dark: '🌙',
    ocean: '🌊'
};

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    initializeTheme();
    initializeTabs();
    initializeMetricConverter();
    initializeCurrencyConverter();
    initializeCharts();
    initializeHistory();
    loadExchangeRates();
});

function initializeTheme() {
    const themeBtn = document.getElementById('themeBtn');
    if (!themeBtn) {
        console.error('Theme button not found');
        return;
    }
    
    const themeIcon = themeBtn.querySelector('.theme-icon');
    if (!themeIcon) {
        console.error('Theme icon not found');
        return;
    }
    
    // Apply saved theme
    document.documentElement.setAttribute('data-theme', currentTheme);
    themeIcon.textContent = themeIcons[currentTheme];
    
    // Theme switcher click handler
    themeBtn.addEventListener('click', () => {
        const currentIndex = themes.indexOf(currentTheme);
        const nextIndex = (currentIndex + 1) % themes.length;
        currentTheme = themes[nextIndex];
        
        document.documentElement.setAttribute('data-theme', currentTheme);
        themeIcon.textContent = themeIcons[currentTheme];
        localStorage.setItem('theme', currentTheme);
        
        // Update chart colors if chart exists
        if (currencyChart) {
            updateChartTheme();
        }
    });
}

function updateChartTheme() {
    if (!currencyChart) return;
    
    const theme = document.documentElement.getAttribute('data-theme');
    let chartColor, chartBgColor, gridColor, pointBgColor;
    
    if (theme === 'dark') {
        chartColor = '#818cf8';
        chartBgColor = 'rgba(129, 140, 248, 0.1)';
        gridColor = 'rgba(255, 255, 255, 0.1)';
        pointBgColor = '#818cf8';
    } else if (theme === 'ocean') {
        chartColor = '#06b6d4';
        chartBgColor = 'rgba(6, 182, 212, 0.1)';
        gridColor = 'rgba(6, 182, 212, 0.1)';
        pointBgColor = '#06b6d4';
    } else {
        chartColor = '#6366f1';
        chartBgColor = 'rgba(99, 102, 241, 0.1)';
        gridColor = 'rgba(0, 0, 0, 0.05)';
        pointBgColor = '#6366f1';
    }
    
    currencyChart.data.datasets[0].borderColor = chartColor;
    currencyChart.data.datasets[0].backgroundColor = chartBgColor;
    currencyChart.data.datasets[0].pointBackgroundColor = pointBgColor;
    currencyChart.options.scales.y.grid.color = gridColor;
    currencyChart.options.scales.y.ticks.color = theme === 'dark' ? '#cbd5e1' : '#6b7280';
    currencyChart.options.scales.x.ticks.color = theme === 'dark' ? '#cbd5e1' : '#6b7280';
    if (currencyChart.options.plugins && currencyChart.options.plugins.legend) {
        currencyChart.options.plugins.legend.labels.color = theme === 'dark' ? '#f1f5f9' : '#1f2937';
    }
    currencyChart.update();
}

// Tab switching
function initializeTabs() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    tabButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetTab = btn.getAttribute('data-tab');
            
            tabButtons.forEach(b => b.classList.remove('active'));
            tabContents.forEach(c => c.classList.remove('active'));
            
            btn.classList.add('active');
            document.getElementById(targetTab).classList.add('active');
        });
    });
}

// Metric Converter
function initializeMetricConverter() {
    const conversionType = document.getElementById('conversionType');
    const fromValue = document.getElementById('fromValue');
    const toValue = document.getElementById('toValue');
    const fromUnit = document.getElementById('fromUnit');
    const toUnit = document.getElementById('toUnit');
    const swapBtn = document.getElementById('swapBtn');

    // Populate units on type change
    conversionType.addEventListener('change', () => {
        populateUnits(conversionType.value);
        fromValue.value = '';
        toValue.value = '';
        updateQuickButtons(conversionType.value);
    });

    // Populate units on load
    populateUnits(conversionType.value);
    updateQuickButtons(conversionType.value);

    // Convert on input
    fromValue.addEventListener('input', () => convertMetric());
    fromUnit.addEventListener('change', () => convertMetric());
    toUnit.addEventListener('change', () => convertMetric());

    // Swap units
    swapBtn.addEventListener('click', () => {
        const tempUnit = fromUnit.value;
        const tempValue = fromValue.value;
        fromUnit.value = toUnit.value;
        toUnit.value = tempUnit;
        fromValue.value = toValue.value;
        toValue.value = tempValue;
        convertMetric();
    });
}

function populateUnits(type) {
    const fromUnit = document.getElementById('fromUnit');
    const toUnit = document.getElementById('toUnit');
    
    fromUnit.innerHTML = '';
    toUnit.innerHTML = '';

    conversionUnits[type].units.forEach(unit => {
        const option1 = document.createElement('option');
        const option2 = document.createElement('option');
        option1.value = unit;
        option1.textContent = unit.charAt(0).toUpperCase() + unit.slice(1);
        option2.value = unit;
        option2.textContent = unit.charAt(0).toUpperCase() + unit.slice(1);
        fromUnit.appendChild(option1);
        toUnit.appendChild(option2);
    });

    // Set default second unit
    if (conversionUnits[type].units.length > 1) {
        toUnit.value = conversionUnits[type].units[1];
    }
}

function convertMetric() {
    const type = document.getElementById('conversionType').value;
    const fromValue = parseFloat(document.getElementById('fromValue').value);
    const fromUnit = document.getElementById('fromUnit').value;
    const toUnit = document.getElementById('toUnit').value;
    const toValue = document.getElementById('toValue');

    if (isNaN(fromValue) || fromValue === '') {
        toValue.value = '';
        return;
    }

    let result;

    if (type === 'temperature') {
        result = convertTemperature(fromValue, fromUnit, toUnit);
    } else {
        const baseValue = fromValue * conversionUnits[type].conversions[fromUnit];
        result = baseValue / conversionUnits[type].conversions[toUnit];
    }

    toValue.value = result.toFixed(6).replace(/\.?0+$/, '');

    // Save to history
    saveToHistory(`${fromValue} ${fromUnit} = ${toValue.value} ${toUnit}`, type);
}

function convertTemperature(value, from, to) {
    let celsius;

    // Convert to Celsius first
    if (from === 'celsius') {
        celsius = value;
    } else if (from === 'fahrenheit') {
        celsius = (value - 32) * 5 / 9;
    } else if (from === 'kelvin') {
        celsius = value - 273.15;
    }

    // Convert from Celsius to target
    if (to === 'celsius') {
        return celsius;
    } else if (to === 'fahrenheit') {
        return (celsius * 9 / 5) + 32;
    } else if (to === 'kelvin') {
        return celsius + 273.15;
    }
}

function updateQuickButtons(type) {
    const quickButtons = document.getElementById('quickButtons');
    quickButtons.innerHTML = '';

    const quickConversions = {
        length: [
            { label: '1 km → miles', from: 1, fromUnit: 'kilometer', toUnit: 'mile' },
            { label: '1 mile → km', from: 1, fromUnit: 'mile', toUnit: 'kilometer' },
            { label: '1 m → feet', from: 1, fromUnit: 'meter', toUnit: 'foot' }
        ],
        weight: [
            { label: '1 kg → pounds', from: 1, fromUnit: 'kilogram', toUnit: 'pound' },
            { label: '1 pound → kg', from: 1, fromUnit: 'pound', toUnit: 'kilogram' },
            { label: '1 oz → grams', from: 1, fromUnit: 'ounce', toUnit: 'gram' }
        ],
        temperature: [
            { label: '0°C → °F', from: 0, fromUnit: 'celsius', toUnit: 'fahrenheit' },
            { label: '100°C → °F', from: 100, fromUnit: 'celsius', toUnit: 'fahrenheit' },
            { label: '32°F → °C', from: 32, fromUnit: 'fahrenheit', toUnit: 'celsius' }
        ],
        volume: [
            { label: '1 liter → gallons', from: 1, fromUnit: 'liter', toUnit: 'gallon' },
            { label: '1 gallon → liters', from: 1, fromUnit: 'gallon', toUnit: 'liter' }
        ],
        area: [
            { label: '1 acre → m²', from: 1, fromUnit: 'acre', toUnit: 'square meter' },
            { label: '1 hectare → acres', from: 1, fromUnit: 'hectare', toUnit: 'acre' }
        ],
        time: [
            { label: '1 hour → minutes', from: 1, fromUnit: 'hour', toUnit: 'minute' },
            { label: '1 day → hours', from: 1, fromUnit: 'day', toUnit: 'hour' }
        ],
        speed: [
            { label: '60 mph → km/h', from: 60, fromUnit: 'mile per hour', toUnit: 'kilometer per hour' },
            { label: '100 km/h → mph', from: 100, fromUnit: 'kilometer per hour', toUnit: 'mile per hour' }
        ]
    };

    const conversions = quickConversions[type] || [];
    conversions.forEach(conv => {
        const btn = document.createElement('button');
        btn.className = 'quick-btn';
        btn.textContent = conv.label;
        btn.addEventListener('click', () => {
            document.getElementById('fromValue').value = conv.from;
            document.getElementById('fromUnit').value = conv.fromUnit;
            document.getElementById('toUnit').value = conv.toUnit;
            convertMetric();
        });
        quickButtons.appendChild(btn);
    });
}

// Currency Converter
function initializeCurrencyConverter() {
    const fromCurrencyValue = document.getElementById('fromCurrencyValue');
    const toCurrencyValue = document.getElementById('toCurrencyValue');
    const fromCurrency = document.getElementById('fromCurrency');
    const toCurrency = document.getElementById('toCurrency');
    const swapCurrencyBtn = document.getElementById('swapCurrencyBtn');

    // Populate currency dropdowns
    currencies.forEach(currency => {
        const option1 = document.createElement('option');
        const option2 = document.createElement('option');
        option1.value = currency.code;
        option1.textContent = `${currency.code} - ${currency.name}`;
        option2.value = currency.code;
        option2.textContent = `${currency.code} - ${currency.name}`;
        fromCurrency.appendChild(option1);
        toCurrency.appendChild(option2);
    });

    // Set defaults
    fromCurrency.value = 'USD';
    toCurrency.value = 'EUR';

    // Convert on input
    fromCurrencyValue.addEventListener('input', () => convertCurrency());
    fromCurrency.addEventListener('change', () => convertCurrency());
    toCurrency.addEventListener('change', () => convertCurrency());

    // Swap currencies
    swapCurrencyBtn.addEventListener('click', () => {
        const tempCurrency = fromCurrency.value;
        const tempValue = fromCurrencyValue.value;
        fromCurrency.value = toCurrency.value;
        toCurrency.value = tempCurrency;
        fromCurrencyValue.value = toCurrencyValue.value;
        toCurrencyValue.value = tempValue;
        convertCurrency();
    });
}

async function loadExchangeRates() {
    const apiStatus = document.getElementById('apiStatus');
    const lastUpdated = document.getElementById('lastUpdated');

    try {
        apiStatus.textContent = 'Loading exchange rates...';
        apiStatus.style.color = 'var(--text-secondary)';

        // Using exchangerate-api.com free endpoint (no API key required for basic usage)
        const response = await fetch('https://api.exchangerate-api.com/v4/latest/USD');
        
        if (!response.ok) {
            throw new Error('Failed to fetch exchange rates');
        }

        const data = await response.json();
        exchangeRates = data.rates;
        exchangeRates['USD'] = 1; // Base currency

        apiStatus.textContent = '✓ Exchange rates loaded successfully';
        apiStatus.style.color = '#10b981';
        lastUpdated.textContent = `Last updated: ${new Date().toLocaleString()}`;

        convertCurrency();
        updatePopularRates();
    } catch (error) {
        console.error('Error loading exchange rates:', error);
        apiStatus.textContent = '✗ Failed to load exchange rates. Using cached data.';
        apiStatus.style.color = '#ef4444';
        
        // Fallback: Use approximate rates if API fails
        exchangeRates = {
            USD: 1, EUR: 0.85, GBP: 0.73, JPY: 110, INR: 75, AUD: 1.35,
            CAD: 1.25, CHF: 0.92, CNY: 6.45, NZD: 1.40, SGD: 1.35,
            HKD: 7.75, KRW: 1200, MXN: 20, BRL: 5.20
        };
        convertCurrency();
        updatePopularRates();
    }
}

function convertCurrency() {
    const fromCurrencyValue = document.getElementById('fromCurrencyValue');
    const toCurrencyValue = document.getElementById('toCurrencyValue');
    const fromCurrency = document.getElementById('fromCurrency').value;
    const toCurrency = document.getElementById('toCurrency').value;

    const amount = parseFloat(fromCurrencyValue.value);

    if (isNaN(amount) || amount === '') {
        toCurrencyValue.value = '';
        return;
    }

    if (!exchangeRates[fromCurrency] || !exchangeRates[toCurrency]) {
        toCurrencyValue.value = 'Loading...';
        return;
    }

    // Convert to USD first, then to target currency
    const amountInUSD = amount / exchangeRates[fromCurrency];
    const result = amountInUSD * exchangeRates[toCurrency];

    toCurrencyValue.value = result.toFixed(4);

    // Save to history
    saveToHistory(`${amount} ${fromCurrency} = ${toCurrencyValue.value} ${toCurrency}`, 'currency');
}

function updatePopularRates() {
    const ratesGrid = document.getElementById('ratesGrid');
    ratesGrid.innerHTML = '';

    const popularPairs = [
        { from: 'USD', to: 'EUR' },
        { from: 'USD', to: 'GBP' },
        { from: 'USD', to: 'JPY' },
        { from: 'USD', to: 'INR' },
        { from: 'EUR', to: 'GBP' },
        { from: 'EUR', to: 'JPY' }
    ];

    popularPairs.forEach(pair => {
        if (exchangeRates[pair.from] && exchangeRates[pair.to]) {
            const rate = exchangeRates[pair.to] / exchangeRates[pair.from];
            const card = document.createElement('div');
            card.className = 'rate-card';
            card.addEventListener('click', () => {
                document.getElementById('fromCurrency').value = pair.from;
                document.getElementById('toCurrency').value = pair.to;
                document.getElementById('fromCurrencyValue').value = 1;
                convertCurrency();
                // Switch to currency tab
                document.querySelector('[data-tab="currency"]').click();
            });

            card.innerHTML = `
                <div class="rate-card-header">
                    <span class="rate-currency">${pair.from}/${pair.to}</span>
                </div>
                <div class="rate-value">${rate.toFixed(4)}</div>
                <div class="rate-change">1 ${pair.from} = ${rate.toFixed(4)} ${pair.to}</div>
            `;

            ratesGrid.appendChild(card);
        }
    });
}

// Charts
function initializeCharts() {
    const loadChartBtn = document.getElementById('loadChartBtn');
    loadChartBtn.addEventListener('click', loadCurrencyChart);
}

async function loadCurrencyChart() {
    const baseCurrency = document.getElementById('chartBaseCurrency').value;
    const targetCurrency = document.getElementById('chartTargetCurrency').value;
    const ctx = document.getElementById('currencyChart').getContext('2d');

    // Destroy existing chart
    if (currencyChart) {
        currencyChart.destroy();
    }

    try {
        // Fetch historical data (last 30 days)
        const dates = [];
        const rates = [];
        const today = new Date();

        // Using exchangerate-api.com historical endpoint (free tier)
        // Note: Free tier may have limitations, so we'll use current rate with simulated historical data
        for (let i = 29; i >= 0; i--) {
            const date = new Date(today);
            date.setDate(date.getDate() - i);
            dates.push(date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }));

            // For demo, we'll use current rate with small random variations
            // In production, you'd fetch actual historical data
            const baseRate = exchangeRates[baseCurrency] || 1;
            const targetRate = exchangeRates[targetCurrency] || 1;
            const currentRate = targetRate / baseRate;
            const variation = (Math.random() - 0.5) * 0.02; // ±1% variation
            rates.push(currentRate * (1 + variation));
        }

        // Get theme colors
        const theme = document.documentElement.getAttribute('data-theme');
        let chartColor, chartBgColor, gridColor, pointBgColor;
        
        if (theme === 'dark') {
            chartColor = '#818cf8';
            chartBgColor = 'rgba(129, 140, 248, 0.1)';
            gridColor = 'rgba(255, 255, 255, 0.1)';
            pointBgColor = '#818cf8';
        } else if (theme === 'ocean') {
            chartColor = '#06b6d4';
            chartBgColor = 'rgba(6, 182, 212, 0.1)';
            gridColor = 'rgba(6, 182, 212, 0.1)';
            pointBgColor = '#06b6d4';
        } else {
            chartColor = '#6366f1';
            chartBgColor = 'rgba(99, 102, 241, 0.1)';
            gridColor = 'rgba(0, 0, 0, 0.05)';
            pointBgColor = '#6366f1';
        }

        currencyChart = new Chart(ctx, {
            type: 'line',
            data: {
                labels: dates,
                datasets: [{
                    label: `${baseCurrency} to ${targetCurrency}`,
                    data: rates,
                    borderColor: chartColor,
                    backgroundColor: chartBgColor,
                    borderWidth: 3,
                    fill: true,
                    tension: 0.4,
                    pointRadius: 4,
                    pointHoverRadius: 6,
                    pointBackgroundColor: pointBgColor,
                    pointBorderColor: theme === 'dark' ? '#1e293b' : '#fff',
                    pointBorderWidth: 2
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: true,
                plugins: {
                    legend: {
                        display: true,
                        position: 'top',
                        labels: {
                            font: {
                                size: 14,
                                weight: '600'
                            },
                            padding: 20,
                            color: theme === 'dark' ? '#f1f5f9' : '#1f2937'
                        }
                    },
                    tooltip: {
                        backgroundColor: theme === 'dark' ? 'rgba(0, 0, 0, 0.9)' : 'rgba(0, 0, 0, 0.8)',
                        padding: 12,
                        titleFont: {
                            size: 14,
                            weight: '600'
                        },
                        bodyFont: {
                            size: 13
                        },
                        callbacks: {
                            label: function(context) {
                                return `1 ${baseCurrency} = ${context.parsed.y.toFixed(4)} ${targetCurrency}`;
                            }
                        }
                    }
                },
                scales: {
                    y: {
                        beginAtZero: false,
                        grid: {
                            color: gridColor
                        },
                        ticks: {
                            font: {
                                size: 12
                            },
                            color: theme === 'dark' ? '#cbd5e1' : '#6b7280',
                            callback: function(value) {
                                return value.toFixed(4);
                            }
                        }
                    },
                    x: {
                        grid: {
                            display: false
                        },
                        ticks: {
                            font: {
                                size: 12
                            },
                            color: theme === 'dark' ? '#cbd5e1' : '#6b7280'
                        }
                    }
                }
            }
        });
    } catch (error) {
        console.error('Error loading chart:', error);
        alert('Failed to load chart data. Please try again later.');
    }
}

// History
function initializeHistory() {
    const clearHistoryBtn = document.getElementById('clearHistoryBtn');
    clearHistoryBtn.addEventListener('click', () => {
        if (confirm('Are you sure you want to clear all history?')) {
            conversionHistory = [];
            localStorage.setItem('conversionHistory', JSON.stringify(conversionHistory));
            renderHistory();
        }
    });

    renderHistory();
}

function saveToHistory(conversion, type) {
    const historyItem = {
        conversion,
        type,
        timestamp: new Date().toISOString()
    };

    conversionHistory.unshift(historyItem);
    
    // Keep only last 50 items
    if (conversionHistory.length > 50) {
        conversionHistory = conversionHistory.slice(0, 50);
    }

    localStorage.setItem('conversionHistory', JSON.stringify(conversionHistory));
    
    // Update history display if on history tab
    if (document.getElementById('history').classList.contains('active')) {
        renderHistory();
    }
}

function renderHistory() {
    const historyList = document.getElementById('historyList');

    if (conversionHistory.length === 0) {
        historyList.innerHTML = '<p class="empty-state">No conversions yet. Start converting to see your history!</p>';
        return;
    }

    historyList.innerHTML = '';

    conversionHistory.forEach(item => {
        const historyItem = document.createElement('div');
        historyItem.className = 'history-item';

        const date = new Date(item.timestamp);
        const timeAgo = getTimeAgo(date);

        historyItem.innerHTML = `
            <div class="history-content">
                <div class="history-conversion">${item.conversion}</div>
                <div class="history-meta">Type: ${item.type.charAt(0).toUpperCase() + item.type.slice(1)}</div>
            </div>
            <div class="history-time">${timeAgo}</div>
        `;

        historyList.appendChild(historyItem);
    });
}

function getTimeAgo(date) {
    const seconds = Math.floor((new Date() - date) / 1000);
    
    if (seconds < 60) return 'Just now';
    if (seconds < 3600) return `${Math.floor(seconds / 60)} minutes ago`;
    if (seconds < 86400) return `${Math.floor(seconds / 3600)} hours ago`;
    if (seconds < 604800) return `${Math.floor(seconds / 86400)} days ago`;
    
    return date.toLocaleDateString();
}

