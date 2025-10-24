import express from 'express';
import cors from 'cors';

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

// Mock data
const users = {
  123: { id: 123, name: 'John Doe', city: 'London' }
};

const weather = {
  Moscow: { city: 'Moscow', temperature: 15, description: 'Cloudy' },
  London: { city: 'London', temperature: 18, description: 'Sunny' }
};

const stocks = {
  'AAPL,GOOG': [
    { symbol: 'AAPL', price: 150.25, change: 1.5 },
    { symbol: 'GOOG', price: 2750.75, change: -10.2 }
  ]
};

const dashboard = [
  { id: 1, component: 'UserProfile', settings: { userId: 123 } },
  { id: 2, component: 'Weather', settings: { defaultCity: 'Moscow' } },
  { id: 3, component: 'StockTicker', settings: { symbols: ['AAPL', 'GOOG'] } }
];

// Routes
app.get('/api/users/:id', (req, res) => {
  const userId = parseInt(req.params.id);
  const user = users[userId];
  
  if (!user) {
    return res.status(404).json({ error: 'User not found' });
  }
  
  // Simulate network delay
  setTimeout(() => {
    res.json(user);
  }, 500);
});

app.get('/api/weather', (req, res) => {
  const city = req.query.city;
  
  if (!city) {
    return res.status(400).json({ error: 'City parameter is required' });
  }
  
  const weatherData = weather[city];
  
  if (!weatherData) {
    return res.status(404).json({ error: 'Weather data not found for this city' });
  }
  
  // Simulate network delay
  setTimeout(() => {
    res.json(weatherData);
  }, 800);
});

app.get('/api/stocks', (req, res) => {
  const symbols = req.query.symbols;
  
  if (!symbols) {
    return res.status(400).json({ error: 'Symbols parameter is required' });
  }
  
  const stocksData = stocks[symbols];
  
  if (!stocksData) {
    return res.status(404).json({ error: 'Stock data not found for these symbols' });
  }
  
  // Simulate network delay
  setTimeout(() => {
    res.json(stocksData);
  }, 600);
});

app.get('/api/dashboard', (req, res) => {
  // Simulate network delay
  setTimeout(() => {
    res.json(dashboard);
  }, 300);
});

app.listen(PORT, () => {
  console.log(`Mock API server running on http://localhost:${PORT}`);
});
