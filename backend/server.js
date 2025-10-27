// const express = require('express');
// const cors = require('cors');

// const app = express();
// const PORT = 3001;

// app.use(cors());
// app.use(express.json());

// // Mock Mother Dairy store data
// const stores = [
//   {
//     id: 1,
//     name: "Mother Dairy - Indirapuram",
//     latitude: 28.53063794808684,
//     longitude:  77.38811777037981,
//     status: "open",
//     address: "Shop No. 12, Shakti Khand, Indirapuram, Ghaziabad",
//     phone: "+91-120-4567890",
//     openingTime: "07:00",
//     closingTime: "22:00",
//     kpis: {
//       dailySales: 45000,
//       monthlySales: 1250000,
//       footfall: 320,
//       averageTicketSize: 140,
//       inventory: {
//         milk: 85,
//         curd: 92,
//         paneer: 78,
//         ghee: 65,
//         icecream: 70
//       },
//       customerSatisfaction: 4.5,
//       stockReplenishment: "Due in 2 days",
//       lastVisit: "2025-10-20"
//     }
//   },
//   {
//     id: 2,
//     name: "Mother Dairy - Vaishali",
//     latitude: 28.6490,
//     longitude: 77.3420,
//     status: "open",
//     address: "Sector 4, Vaishali, Ghaziabad",
//     phone: "+91-120-4567891",
//     openingTime: "06:30",
//     closingTime: "22:30",
//     kpis: {
//       dailySales: 52000,
//       monthlySales: 1450000,
//       footfall: 410,
//       averageTicketSize: 127,
//       inventory: {
//         milk: 90,
//         curd: 88,
//         paneer: 82,
//         ghee: 75,
//         icecream: 68
//       },
//       customerSatisfaction: 4.7,
//       stockReplenishment: "Due tomorrow",
//       lastVisit: "2025-10-22"
//     }
//   },
//   {
//     id: 3,
//     name: "Mother Dairy - Kaushambi",
//     latitude: 28.6430,
//     longitude: 77.3190,
//     status: "closed",
//     address: "Near Kaushambi Metro Station, Ghaziabad",
//     phone: "+91-120-4567892",
//     openingTime: "07:00",
//     closingTime: "21:30",
//     kpis: {
//       dailySales: 38000,
//       monthlySales: 980000,
//       footfall: 285,
//       averageTicketSize: 133,
//       inventory: {
//         milk: 60,
//         curd: 55,
//         paneer: 45,
//         ghee: 50,
//         icecream: 40
//       },
//       customerSatisfaction: 4.2,
//       stockReplenishment: "Urgent - Today",
//       lastVisit: "2025-10-18"
//     }
//   },
//   {
//     id: 4,
//     name: "Mother Dairy - Raj Nagar",
//     latitude: 28.6710,
//     longitude: 77.4280,
//     status: "open",
//     address: "Raj Nagar Extension, Ghaziabad",
//     phone: "+91-120-4567893",
//     openingTime: "06:00",
//     closingTime: "23:00",
//     kpis: {
//       dailySales: 61000,
//       monthlySales: 1720000,
//       footfall: 520,
//       averageTicketSize: 117,
//       inventory: {
//         milk: 95,
//         curd: 90,
//         paneer: 88,
//         ghee: 80,
//         icecream: 85
//       },
//       customerSatisfaction: 4.8,
//       stockReplenishment: "Stocked for 3 days",
//       lastVisit: "2025-10-24"
//     }
//   },
//   {
//     id: 5,
//     name: "Mother Dairy - Crossings Republik",
//     latitude: 28.6320,
//     longitude: 77.4420,
//     status: "open",
//     address: "Crossings Republik, Ghaziabad",
//     phone: "+91-120-4567894",
//     openingTime: "07:00",
//     closingTime: "22:00",
//     kpis: {
//       dailySales: 48000,
//       monthlySales: 1320000,
//       footfall: 360,
//       averageTicketSize: 133,
//       inventory: {
//         milk: 78,
//         curd: 82,
//         paneer: 70,
//         ghee: 68,
//         icecream: 75
//       },
//       customerSatisfaction: 4.4,
//       stockReplenishment: "Due in 2 days",
//       lastVisit: "2025-10-21"
//     }
//   },
//   {
//     id: 6,
//     name: "Mother Dairy - Vasundhara",
//     latitude: 28.6610,
//     longitude: 77.3810,
//     status: "open",
//     address: "Sector 16, Vasundhara, Ghaziabad",
//     phone: "+91-120-4567895",
//     openingTime: "06:30",
//     closingTime: "22:30",
//     kpis: {
//       dailySales: 55000,
//       monthlySales: 1580000,
//       footfall: 445,
//       averageTicketSize: 124,
//       inventory: {
//         milk: 88,
//         curd: 85,
//         paneer: 80,
//         ghee: 72,
//         icecream: 78
//       },
//       customerSatisfaction: 4.6,
//       stockReplenishment: "Stocked for 3 days",
//       lastVisit: "2025-10-23"
//     }
//   }
// ];

// // Get all stores
// app.get('/api/stores', (req, res) => {
//   res.json(stores);
// });

// // Get nearby stores based on user location
// app.get('/api/stores/nearby', (req, res) => {
//   const { lat, lng, radius = 5 } = req.query;
  
//   if (!lat || !lng) {
//     return res.status(400).json({ error: 'Latitude and longitude are required' });
//   }

//   const userLat = parseFloat(lat);
//   const userLng = parseFloat(lng);

//   // Calculate distance using Haversine formula
//   const calculateDistance = (lat1, lon1, lat2, lon2) => {
//     const R = 6371; // Earth's radius in km
//     const dLat = (lat2 - lat1) * Math.PI / 180;
//     const dLon = (lon2 - lon1) * Math.PI / 180;
//     const a = 
//       Math.sin(dLat/2) * Math.sin(dLat/2) +
//       Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
//       Math.sin(dLon/2) * Math.sin(dLon/2);
//     const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
//     return R * c;
//   };

//   const nearbyStores = stores
//     .map(store => ({
//       ...store,
//       distance: calculateDistance(userLat, userLng, store.latitude, store.longitude)
//     }))
//     .filter(store => store.distance <= parseFloat(radius))
//     .sort((a, b) => a.distance - b.distance);

//   res.json(nearbyStores);
// });

// // Get specific store by ID
// app.get('/api/stores/:id', (req, res) => {
//   const store = stores.find(s => s.id === parseInt(req.params.id));
  
//   if (!store) {
//     return res.status(404).json({ error: 'Store not found' });
//   }
  
//   res.json(store);
// });

// // Update KPI after executive visit
// app.post('/api/stores/:id/visit', (req, res) => {
//   const store = stores.find(s => s.id === parseInt(req.params.id));
  
//   if (!store) {
//     return res.status(404).json({ error: 'Store not found' });
//   }

//   store.kpis.lastVisit = new Date().toISOString().split('T')[0];
  
//   res.json({ message: 'Visit recorded successfully', store });
// });

// app.listen(PORT,'0.0.0.0', () => {
//   console.log(`Server running on http://localhost:${PORT}`);
// });



const express = require('express');
const cors = require('cors');
const path = require('path');


const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());


// ============================
// 🧠 API Routes (your existing ones)
// ============================

// Mock Mother Dairy store data

const stores = [
  {
    id: 1,
    name: "Mother Dairy - Indirapuram",
    latitude: 28.53063794808684,
    longitude:  77.38811777037981,
    status: "open",
    address: "Shop No. 12, Shakti Khand, Indirapuram, Ghaziabad",
    phone: "+91-120-4567890",
    openingTime: "07:00",
    closingTime: "22:00",
    kpis: {
      dailySales: 45000,
      monthlySales: 1250000,
      footfall: 320,
      averageTicketSize: 140,
      inventory: {
        milk: 85,
        curd: 92,
        paneer: 78,
        ghee: 65,
        icecream: 70
      },
      customerSatisfaction: 4.5,
      stockReplenishment: "Due in 2 days",
      lastVisit: "2025-10-20"
    }
  },
  {
    id: 2,
    name: "Mother Dairy - Vaishali",
    latitude: 28.53088739020414, 
    longitude: 77.38869889949667,
    status: "open",
    address: "Sector 4, Vaishali, Ghaziabad",
    phone: "+91-120-4567891",
    openingTime: "06:30",
    closingTime: "22:30",
    kpis: {
      dailySales: 52000,
      monthlySales: 1450000,
      footfall: 410,
      averageTicketSize: 127,
      inventory: {
        milk: 90,
        curd: 88,
        paneer: 82,
        ghee: 75,
        icecream: 68
      },
      customerSatisfaction: 4.7,
      stockReplenishment: "Due tomorrow",
      lastVisit: "2025-10-22"
    }
  },
  {
    id: 3,
    name: "Mother Dairy - Kaushambi",
    latitude: 28.6430,
    longitude: 77.3190,
    status: "closed",
    address: "Near Kaushambi Metro Station, Ghaziabad",
    phone: "+91-120-4567892",
    openingTime: "07:00",
    closingTime: "21:30",
    kpis: {
      dailySales: 38000,
      monthlySales: 980000,
      footfall: 285,
      averageTicketSize: 133,
      inventory: {
        milk: 60,
        curd: 55,
        paneer: 45,
        ghee: 50,
        icecream: 40
      },
      customerSatisfaction: 4.2,
      stockReplenishment: "Urgent - Today",
      lastVisit: "2025-10-18"
    }
  },
  {
    id: 4,
    name: "Mother Dairy - Raj Nagar",
    latitude: 28.6710,
    longitude: 77.4280,
    status: "open",
    address: "Raj Nagar Extension, Ghaziabad",
    phone: "+91-120-4567893",
    openingTime: "06:00",
    closingTime: "23:00",
    kpis: {
      dailySales: 61000,
      monthlySales: 1720000,
      footfall: 520,
      averageTicketSize: 117,
      inventory: {
        milk: 95,
        curd: 90,
        paneer: 88,
        ghee: 80,
        icecream: 85
      },
      customerSatisfaction: 4.8,
      stockReplenishment: "Stocked for 3 days",
      lastVisit: "2025-10-24"
    }
  },
  {
    id: 5,
    name: "Mother Dairy - Crossings Republik",
    latitude: 28.6320,
    longitude: 77.4420,
    status: "open",
    address: "Crossings Republik, Ghaziabad",
    phone: "+91-120-4567894",
    openingTime: "07:00",
    closingTime: "22:00",
    kpis: {
      dailySales: 48000,
      monthlySales: 1320000,
      footfall: 360,
      averageTicketSize: 133,
      inventory: {
        milk: 78,
        curd: 82,
        paneer: 70,
        ghee: 68,
        icecream: 75
      },
      customerSatisfaction: 4.4,
      stockReplenishment: "Due in 2 days",
      lastVisit: "2025-10-21"
    }
  },
  {
    id: 6,
    name: "Mother Dairy - Vasundhara",
    latitude: 28.6610,
    longitude: 77.3810,
    status: "open",
    address: "Sector 16, Vasundhara, Ghaziabad",
    phone: "+91-120-4567895",
    openingTime: "06:30",
    closingTime: "22:30",
    kpis: {
      dailySales: 55000,
      monthlySales: 1580000,
      footfall: 445,
      averageTicketSize: 124,
      inventory: {
        milk: 88,
        curd: 85,
        paneer: 80,
        ghee: 72,
        icecream: 78
      },
      customerSatisfaction: 4.6,
      stockReplenishment: "Stocked for 3 days",
      lastVisit: "2025-10-23"
    }
  }
];

// Get all stores
app.get('/api/stores', (req, res) => {
  res.json(stores);
});

// Get nearby stores based on user location
app.get('/api/stores/nearby', (req, res) => {
  const { lat, lng, radius = 5 } = req.query;

  if (!lat || !lng) {
    return res.status(400).json({ error: 'Latitude and longitude are required' });
  }

  const userLat = parseFloat(lat);
  const userLng = parseFloat(lng);

  const calculateDistance = (lat1, lon1, lat2, lon2) => {
    const R = 6371;
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a =
      Math.sin(dLat / 2) ** 2 +
      Math.cos(lat1 * Math.PI / 180) *
        Math.cos(lat2 * Math.PI / 180) *
        Math.sin(dLon / 2) ** 2;
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  };

  const nearbyStores = stores
    .map(store => ({
      ...store,
      distance: calculateDistance(userLat, userLng, store.latitude, store.longitude),
    }))
    .filter(store => store.distance <= parseFloat(radius))
    .sort((a, b) => a.distance - b.distance);

  res.json(nearbyStores);
});

// Get specific store by ID
app.get('/api/stores/:id', (req, res) => {
  const store = stores.find(s => s.id === parseInt(req.params.id));
  if (!store) return res.status(404).json({ error: 'Store not found' });
  res.json(store);
});

// Update KPI after executive visit
app.post('/api/stores/:id/visit', (req, res) => {
  const store = stores.find(s => s.id === parseInt(req.params.id));
  if (!store) return res.status(404).json({ error: 'Store not found' });
  store.kpis.lastVisit = new Date().toISOString().split('T')[0];
  res.json({ message: 'Visit recorded successfully', store });
});

// ============================
// 🧱 Serve React Frontend Build
// ============================

// Assuming your folder structure:
// backend/
//   server.js
// frontend/
//   dist/  ← created after `npm run build`

const frontendPath = path.join(__dirname, '../frontend/dist');
app.use(express.static(frontendPath));

// Serve index.html for all other routes (SPA)
// app.get('/*', (req, res) => {
//   res.sendFile(path.join(frontendPath, 'index.html'));
// });
app.use((req, res) => {
  res.sendFile(path.join(frontendPath, 'index.html'));
});

// Start Server
app.listen(PORT, '0.0.0.0', () => {
  console.log(`✅ Server running at http://localhost:${PORT}`);
});
