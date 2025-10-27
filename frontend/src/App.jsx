// // // // // // // import React, { useState, useEffect } from 'react';
// // // // // // // import { MapPin, Navigation, TrendingUp, Users, DollarSign, Package, Star, Clock, Phone, Calendar } from 'lucide-react';

// // // // // // // const API_BASE_URL = 'http://localhost:3001/api';
// // // // // // // const GOOGLE_MAPS_API_KEY = 'AIzaSyBiXsMRxc7fLffJBQTzDhaTTBSxHux-Ygk';

// // // // // // // const App = () => {
// // // // // // //   const [stores, setStores] = useState([]);
// // // // // // //   const [nearbyStores, setNearbyStores] = useState([]);
// // // // // // //   const [selectedStore, setSelectedStore] = useState(null);
// // // // // // //   const [userLocation, setUserLocation] = useState(null);
// // // // // // //   const [map, setMap] = useState(null);
// // // // // // //   const [markers, setMarkers] = useState([]);
// // // // // // //   const [loading, setLoading] = useState(true);
// // // // // // //   const [viewMode, setViewMode] = useState('map');
// // // // // // //   const [locationError, setLocationError] = useState(null);
// // // // // // //   const [watchId, setWatchId] = useState(null);
// // // // // // //   const [userMarker, setUserMarker] = useState(null);

// // // // // // //   useEffect(() => {
// // // // // // //     const script = document.createElement('script');
// // // // // // //     script.src = `https://maps.googleapis.com/maps/api/js?key=${GOOGLE_MAPS_API_KEY}`;
// // // // // // //     script.async = true;
// // // // // // //     script.onload = () => {
// // // // // // //       initMap();
// // // // // // //     };
// // // // // // //     document.head.appendChild(script);

// // // // // // //     return () => {
// // // // // // //       if (document.head.contains(script)) {
// // // // // // //         document.head.removeChild(script);
// // // // // // //       }
// // // // // // //       if (watchId !== null) {
// // // // // // //         navigator.geolocation.clearWatch(watchId);
// // // // // // //       }
// // // // // // //     };
// // // // // // //   }, []);

// // // // // // //   const initMap = () => {
// // // // // // //     console.log('Initializing map and requesting location...');
// // // // // // //     setLoading(true);

// // // // // // //     if (!navigator.geolocation) {
// // // // // // //       console.error('Geolocation is not supported by your browser');
// // // // // // //       setLocationError('Geolocation is not supported by your browser. Please use a modern browser with GPS support.');
// // // // // // //       setLoading(false);
// // // // // // //       return;
// // // // // // //     }

// // // // // // //     // Get initial position first
// // // // // // //     navigator.geolocation.getCurrentPosition(
      
// // // // // // //       (position) => {
// // // // // // //         console.log('Initial location obtained:', position.coords);
// // // // // // //         const userPos = {
// // // // // // //           lat: position.coords.latitude,
// // // // // // //           lng: position.coords.longitude
// // // // // // //         };
// // // // // // //         setUserLocation(userPos);
// // // // // // //         setLocationError(null);

// // // // // // //         const mapInstance = new window.google.maps.Map(document.getElementById('map'), {
// // // // // // //           center: userPos,
// // // // // // //           zoom: 15,
// // // // // // //           styles: [
// // // // // // //             {
// // // // // // //               featureType: 'poi',
// // // // // // //               elementType: 'labels',
// // // // // // //               stylers: [{ visibility: 'off' }]
// // // // // // //             }
// // // // // // //           ]
// // // // // // //         });

// // // // // // //         // Create user marker
// // // // // // //         const marker = new window.google.maps.Marker({
// // // // // // //           position: userPos,
// // // // // // //           map: mapInstance,
// // // // // // //           icon: {
// // // // // // //             path: window.google.maps.SymbolPath.CIRCLE,
// // // // // // //             scale: 12,
// // // // // // //             fillColor: '#4285F4',
// // // // // // //             fillOpacity: 1,
// // // // // // //             strokeColor: '#ffffff',
// // // // // // //             strokeWeight: 4
// // // // // // //           },
// // // // // // //           title: 'Your Location',
// // // // // // //           zIndex: 1000
// // // // // // //         });
// // // // // // //         setUserMarker(marker);

// // // // // // //         setMap(mapInstance);
// // // // // // //         fetchStoresAndDisplay(mapInstance, userPos);

// // // // // // //         // Start real-time tracking
// // // // // // //         startLocationTracking(mapInstance, marker);
// // // // // // //       },
// // // // // // //       (error) => {
// // // // // // //         console.error('Geolocation error:', error.code, error.message);
// // // // // // //         let errorMsg = '';
// // // // // // //         switch(error.code) {
// // // // // // //           case error.PERMISSION_DENIED:
// // // // // // //             errorMsg = '❌ Location permission denied. Please enable location access in your browser settings and reload the page.';
// // // // // // //             break;
// // // // // // //           case error.POSITION_UNAVAILABLE:
// // // // // // //             errorMsg = '❌ Location information is unavailable. Please check your device GPS settings.';
// // // // // // //             break;
// // // // // // //           case error.TIMEOUT:
// // // // // // //             errorMsg = '❌ Location request timed out. Please check your internet connection.';
// // // // // // //             break;
// // // // // // //           default:
// // // // // // //             errorMsg = '❌ An unknown error occurred while getting your location.';
// // // // // // //         }
// // // // // // //         setLocationError(errorMsg);
// // // // // // //         setLoading(false);
// // // // // // //       },
// // // // // // //       {
// // // // // // //         enableHighAccuracy: true,
// // // // // // //         timeout: 15000,
// // // // // // //         maximumAge: 0
// // // // // // //       }
// // // // // // //     );
// // // // // // //   };

// // // // // // //   const startLocationTracking = (mapInstance, marker) => {
// // // // // // //     console.log('Starting real-time GPS tracking...');
    
// // // // // // //     const id = navigator.geolocation.watchPosition(
// // // // // // //       (position) => {
// // // // // // //         const newPos = {
// // // // // // //           lat: position.coords.latitude,
// // // // // // //           lng: position.coords.longitude
// // // // // // //         };
        
// // // // // // //         console.log('Location updated:', newPos);
// // // // // // //         setUserLocation(newPos);
        
// // // // // // //         // Update marker position
// // // // // // //         marker.setPosition(newPos);
        
// // // // // // //         // Check if near any store
// // // // // // //         checkNearbyStores(newPos);
// // // // // // //       },
// // // // // // //       (error) => {
// // // // // // //         console.error('Tracking error:', error.message);
// // // // // // //       },
// // // // // // //       {
// // // // // // //         enableHighAccuracy: true,
// // // // // // //         timeout: 10000,
// // // // // // //         maximumAge: 0
// // // // // // //       }
// // // // // // //     );
    
// // // // // // //     setWatchId(id);
// // // // // // //   };

// // // // // // //   // const checkNearbyStores = (currentPos) => {
// // // // // // //   //   stores.forEach(store => {
// // // // // // //   //     const distance = calculateDistance(
// // // // // // //   //       currentPos.lat,
// // // // // // //   //       currentPos.lng,
// // // // // // //   //       store.latitude,
// // // // // // //   //       store.longitude
// // // // // // //   //     );
      
// // // // // // //   //     // Auto-open dashboard if within 100 meters
// // // // // // //   //     if (distance < 0.1 && (!selectedStore || selectedStore.id !== store.id)) {
// // // // // // //   //       console.log(`You are near ${store.name}!`);
// // // // // // //   //       handleStoreSelect(store);
// // // // // // //   //       recordVisit(store.id);
// // // // // // //   //     }
// // // // // // //   //   });
// // // // // // //   // };
// // // // // // //   const checkNearbyStores = (currentPos) => {
// // // // // // //     if (stores.length === 0) return; // Don't check if stores not loaded yet
    
// // // // // // //     stores.forEach(store => {
// // // // // // //       const distance = calculateDistance(
// // // // // // //         currentPos.lat,
// // // // // // //         currentPos.lng,
// // // // // // //         store.latitude,
// // // // // // //         store.longitude
// // // // // // //       );
      
// // // // // // //       // Auto-open dashboard if within 100 meters
// // // // // // //       if (distance < 0.1 && (!selectedStore || selectedStore.id !== store.id)) {
// // // // // // //         console.log(`You are near ${store.name}!`);
// // // // // // //         handleStoreSelect(store);
// // // // // // //         recordVisit(store.id);
// // // // // // //       }
// // // // // // //     });
// // // // // // //   };

// // // // // // //   const useDefaultLocation = () => {
// // // // // // //     // Remove this function - we don't use default location anymore
// // // // // // //     console.log('Default location disabled - GPS required');
// // // // // // //   };

// // // // // // //   const fetchStoresAndDisplay = async (mapInstance, userPos) => {
// // // // // // //     try {
// // // // // // //       const response = await fetch(`${API_BASE_URL}/stores`);
// // // // // // //       const allStores = await response.json();
// // // // // // //       setStores(allStores);

// // // // // // //       const nearbyResponse = await fetch(
// // // // // // //         `${API_BASE_URL}/stores/nearby?lat=${userPos.lat}&lng=${userPos.lng}&radius=10`
// // // // // // //       );
// // // // // // //       const nearby = await nearbyResponse.json();
// // // // // // //       setNearbyStores(nearby);

// // // // // // //       displayStoreMarkers(mapInstance, allStores, userPos);
// // // // // // //       setLoading(false);
// // // // // // //     } catch (error) {
// // // // // // //       console.error('Error fetching stores:', error);
// // // // // // //       setLoading(false);
// // // // // // //     }
// // // // // // //   };

// // // // // // //   const displayStoreMarkers = (mapInstance, storesToDisplay) => {
// // // // // // //     markers.forEach(marker => marker.setMap(null));
// // // // // // //     const newMarkers = [];

// // // // // // //     storesToDisplay.forEach(store => {
// // // // // // //       const markerColor = store.status === 'open' ? '#10b981' : '#ef4444';
// // // // // // //       const svgMarker = `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32">
// // // // // // //         <circle cx="16" cy="16" r="14" fill="${markerColor}" stroke="white" stroke-width="2"/>
// // // // // // //         <text x="16" y="21" font-size="16" text-anchor="middle" fill="white" font-weight="bold">M</text>
// // // // // // //       </svg>`;

// // // // // // //       const marker = new window.google.maps.Marker({
// // // // // // //         position: { lat: store.latitude, lng: store.longitude },
// // // // // // //         map: mapInstance,
// // // // // // //         title: store.name,
// // // // // // //         icon: {
// // // // // // //           url: 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svgMarker),
// // // // // // //           scaledSize: new window.google.maps.Size(32, 32)
// // // // // // //         }
// // // // // // //       });

// // // // // // //       marker.addListener('click', () => {
// // // // // // //         handleStoreSelect(store);
// // // // // // //       });

// // // // // // //       newMarkers.push(marker);
// // // // // // //     });

// // // // // // //     setMarkers(newMarkers);
// // // // // // //   };

// // // // // // //   const handleStoreSelect = (store) => {
// // // // // // //     setSelectedStore(store);
// // // // // // //     setViewMode('dashboard');
// // // // // // //   };

// // // // // // //   const calculateDistance = (lat1, lon1, lat2, lon2) => {
// // // // // // //     const R = 6371;
// // // // // // //     const dLat = (lat2 - lat1) * Math.PI / 180;
// // // // // // //     const dLon = (lon2 - lon1) * Math.PI / 180;
// // // // // // //     const a = 
// // // // // // //       Math.sin(dLat/2) * Math.sin(dLat/2) +
// // // // // // //       Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
// // // // // // //       Math.sin(dLon/2) * Math.sin(dLon/2);
// // // // // // //     const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
// // // // // // //     return R * c;
// // // // // // //   };

// // // // // // //   const recordVisit = async (storeId) => {
// // // // // // //     try {
// // // // // // //       await fetch(`${API_BASE_URL}/stores/${storeId}/visit`, {
// // // // // // //         method: 'POST'
// // // // // // //       });
// // // // // // //     } catch (error) {
// // // // // // //       console.error('Error recording visit:', error);
// // // // // // //     }
// // // // // // //   };

// // // // // // //   const formatCurrency = (amount) => {
// // // // // // //     return new Intl.NumberFormat('en-IN', {
// // // // // // //       style: 'currency',
// // // // // // //       currency: 'INR',
// // // // // // //       maximumFractionDigits: 0
// // // // // // //     }).format(amount);
// // // // // // //   };

// // // // // // //   return (
// // // // // // //     <div style={{ 
// // // // // // //       fontFamily: 'system-ui, -apple-system, sans-serif',
// // // // // // //       height: '100vh',
// // // // // // //       display: 'flex',
// // // // // // //       flexDirection: 'column',
// // // // // // //       background: '#f8fafc'
// // // // // // //     }}>
// // // // // // //       <header style={{
// // // // // // //         background: 'linear-gradient(135deg, #0066cc 0%, #004d99 100%)',
// // // // // // //         color: 'white',
// // // // // // //         padding: '1rem 2rem',
// // // // // // //         boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
// // // // // // //       }}>
// // // // // // //         <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
// // // // // // //           <div style={{
// // // // // // //             width: '48px',
// // // // // // //             height: '48px',
// // // // // // //             background: 'white',
// // // // // // //             borderRadius: '12px',
// // // // // // //             display: 'flex',
// // // // // // //             alignItems: 'center',
// // // // // // //             justifyContent: 'center',
// // // // // // //             fontSize: '24px',
// // // // // // //             fontWeight: 'bold',
// // // // // // //             color: '#0066cc'
// // // // // // //           }}>
// // // // // // //             MD
// // // // // // //           </div>
// // // // // // //           <div>
// // // // // // //             <h1 style={{ margin: 0, fontSize: '1.5rem', fontWeight: '600' }}>
// // // // // // //               Mother Dairy Store Locator
// // // // // // //             </h1>
// // // // // // //             <p style={{ margin: 0, fontSize: '0.875rem', opacity: 0.9 }}>
// // // // // // //               Store Executive Dashboard
// // // // // // //             </p>
// // // // // // //           </div>
// // // // // // //         </div>
// // // // // // //       </header>

// // // // // // //       {locationError && (
// // // // // // //         <div style={{
// // // // // // //           background: '#fee2e2',
// // // // // // //           color: '#991b1b',
// // // // // // //           padding: '1rem 2rem',
// // // // // // //           textAlign: 'center',
// // // // // // //           fontSize: '0.875rem',
// // // // // // //           fontWeight: '500',
// // // // // // //           borderBottom: '2px solid #ef4444'
// // // // // // //         }}>
// // // // // // //           {locationError}
// // // // // // //           <div style={{ marginTop: '0.5rem', fontSize: '0.8rem' }}>
// // // // // // //             💡 Tip: Check browser address bar for location permission settings
// // // // // // //           </div>
// // // // // // //         </div>
// // // // // // //       )}

// // // // // // //       {userLocation && !locationError && (
// // // // // // //         <div style={{
// // // // // // //           background: '#dcfce7',
// // // // // // //           color: '#166534',
// // // // // // //           padding: '0.75rem 2rem',
// // // // // // //           textAlign: 'center',
// // // // // // //           fontSize: '0.875rem',
// // // // // // //           fontWeight: '500',
// // // // // // //           borderBottom: '2px solid #10b981'
// // // // // // //         }}>
// // // // // // //           🟢 Real-time GPS tracking active - Your location is being monitored
// // // // // // //         </div>
// // // // // // //       )}

// // // // // // //       <div style={{ display: 'flex', flex: 1, overflow: 'hidden' }}>
// // // // // // //         <aside style={{
// // // // // // //           width: '320px',
// // // // // // //           background: 'white',
// // // // // // //           borderRight: '1px solid #e2e8f0',
// // // // // // //           overflowY: 'auto',
// // // // // // //           display: 'flex',
// // // // // // //           flexDirection: 'column'
// // // // // // //         }}>
// // // // // // //           <div style={{ padding: '1.5rem' }}>
// // // // // // //             <div style={{
// // // // // // //               display: 'flex',
// // // // // // //               gap: '0.5rem',
// // // // // // //               marginBottom: '1.5rem'
// // // // // // //             }}>
// // // // // // //               <button
// // // // // // //                 onClick={() => setViewMode('map')}
// // // // // // //                 style={{
// // // // // // //                   flex: 1,
// // // // // // //                   padding: '0.75rem',
// // // // // // //                   background: viewMode === 'map' ? '#0066cc' : '#f1f5f9',
// // // // // // //                   color: viewMode === 'map' ? 'white' : '#475569',
// // // // // // //                   border: 'none',
// // // // // // //                   borderRadius: '8px',
// // // // // // //                   cursor: 'pointer',
// // // // // // //                   fontWeight: '500',
// // // // // // //                   fontSize: '0.875rem',
// // // // // // //                   transition: 'all 0.2s'
// // // // // // //                 }}
// // // // // // //               >
// // // // // // //                 <MapPin size={16} style={{ marginRight: '0.5rem', verticalAlign: 'middle' }} />
// // // // // // //                 Map View
// // // // // // //               </button>
// // // // // // //               <button
// // // // // // //                 onClick={() => selectedStore && setViewMode('dashboard')}
// // // // // // //                 disabled={!selectedStore}
// // // // // // //                 style={{
// // // // // // //                   flex: 1,
// // // // // // //                   padding: '0.75rem',
// // // // // // //                   background: viewMode === 'dashboard' ? '#0066cc' : '#f1f5f9',
// // // // // // //                   color: viewMode === 'dashboard' ? 'white' : '#475569',
// // // // // // //                   border: 'none',
// // // // // // //                   borderRadius: '8px',
// // // // // // //                   cursor: selectedStore ? 'pointer' : 'not-allowed',
// // // // // // //                   fontWeight: '500',
// // // // // // //                   fontSize: '0.875rem',
// // // // // // //                   opacity: selectedStore ? 1 : 0.5,
// // // // // // //                   transition: 'all 0.2s'
// // // // // // //                 }}
// // // // // // //               >
// // // // // // //                 <TrendingUp size={16} style={{ marginRight: '0.5rem', verticalAlign: 'middle' }} />
// // // // // // //                 Dashboard
// // // // // // //               </button>
// // // // // // //             </div>

// // // // // // //             <h3 style={{
// // // // // // //               margin: '0 0 1rem 0',
// // // // // // //               fontSize: '1rem',
// // // // // // //               fontWeight: '600',
// // // // // // //               color: '#1e293b',
// // // // // // //               display: 'flex',
// // // // // // //               alignItems: 'center',
// // // // // // //               gap: '0.5rem'
// // // // // // //             }}>
// // // // // // //               <Navigation size={18} />
// // // // // // //               Nearby Stores ({nearbyStores.length})
// // // // // // //             </h3>
// // // // // // //           </div>

// // // // // // //           <div style={{ flex: 1, overflowY: 'auto' }}>
// // // // // // //             {loading ? (
// // // // // // //               <div style={{ padding: '2rem', textAlign: 'center', color: '#64748b' }}>
// // // // // // //                 Loading stores...
// // // // // // //               </div>
// // // // // // //             ) : nearbyStores.length === 0 ? (
// // // // // // //               <div style={{ padding: '2rem', textAlign: 'center', color: '#64748b' }}>
// // // // // // //                 No stores found nearby
// // // // // // //               </div>
// // // // // // //             ) : (
// // // // // // //               nearbyStores.map(store => (
// // // // // // //                 <div
// // // // // // //                   key={store.id}
// // // // // // //                   onClick={() => handleStoreSelect(store)}
// // // // // // //                   style={{
// // // // // // //                     padding: '1rem 1.5rem',
// // // // // // //                     borderBottom: '1px solid #f1f5f9',
// // // // // // //                     cursor: 'pointer',
// // // // // // //                     background: selectedStore?.id === store.id ? '#eff6ff' : 'transparent',
// // // // // // //                     transition: 'all 0.2s'
// // // // // // //                   }}
// // // // // // //                   onMouseEnter={(e) => {
// // // // // // //                     if (selectedStore?.id !== store.id) {
// // // // // // //                       e.currentTarget.style.background = '#f8fafc';
// // // // // // //                     }
// // // // // // //                   }}
// // // // // // //                   onMouseLeave={(e) => {
// // // // // // //                     if (selectedStore?.id !== store.id) {
// // // // // // //                       e.currentTarget.style.background = 'transparent';
// // // // // // //                     }
// // // // // // //                   }}
// // // // // // //                 >
// // // // // // //                   <div style={{
// // // // // // //                     display: 'flex',
// // // // // // //                     justifyContent: 'space-between',
// // // // // // //                     alignItems: 'flex-start',
// // // // // // //                     marginBottom: '0.5rem'
// // // // // // //                   }}>
// // // // // // //                     <h4 style={{
// // // // // // //                       margin: 0,
// // // // // // //                       fontSize: '0.9rem',
// // // // // // //                       fontWeight: '600',
// // // // // // //                       color: '#1e293b'
// // // // // // //                     }}>
// // // // // // //                       {store.name}
// // // // // // //                     </h4>
// // // // // // //                     <span style={{
// // // // // // //                       padding: '0.25rem 0.75rem',
// // // // // // //                       borderRadius: '12px',
// // // // // // //                       fontSize: '0.75rem',
// // // // // // //                       fontWeight: '500',
// // // // // // //                       background: store.status === 'open' ? '#dcfce7' : '#fee2e2',
// // // // // // //                       color: store.status === 'open' ? '#166534' : '#991b1b'
// // // // // // //                     }}>
// // // // // // //                       {store.status === 'open' ? 'Open' : 'Closed'}
// // // // // // //                     </span>
// // // // // // //                   </div>
// // // // // // //                   <p style={{
// // // // // // //                     margin: '0 0 0.5rem 0',
// // // // // // //                     fontSize: '0.8rem',
// // // // // // //                     color: '#64748b',
// // // // // // //                     lineHeight: '1.4'
// // // // // // //                   }}>
// // // // // // //                     {store.address}
// // // // // // //                   </p>
// // // // // // //                   <div style={{
// // // // // // //                     display: 'flex',
// // // // // // //                     justifyContent: 'space-between',
// // // // // // //                     alignItems: 'center'
// // // // // // //                   }}>
// // // // // // //                     <span style={{
// // // // // // //                       fontSize: '0.8rem',
// // // // // // //                       color: '#0066cc',
// // // // // // //                       fontWeight: '500'
// // // // // // //                     }}>
// // // // // // //                       {store.distance.toFixed(1)} km away
// // // // // // //                     </span>
// // // // // // //                     <span style={{
// // // // // // //                       fontSize: '0.75rem',
// // // // // // //                       color: '#64748b'
// // // // // // //                     }}>
// // // // // // //                       {store.openingTime} - {store.closingTime}
// // // // // // //                     </span>
// // // // // // //                   </div>
// // // // // // //                 </div>
// // // // // // //               ))
// // // // // // //             )}
// // // // // // //           </div>
// // // // // // //         </aside>

// // // // // // //         <main style={{ flex: 1, position: 'relative', overflow: 'hidden' }}>
// // // // // // //         {viewMode === 'map' ? (
// // // // // // //   <div id="map" style={{ width: '100%', height: '100%', display: 'block' }}></div>
// // // // // // //           ) : selectedStore ? (
// // // // // // //             <div style={{
// // // // // // //               display: 'block',
// // // // // // //               height: '100%',
// // // // // // //               overflowY: 'auto',
// // // // // // //               padding: '2rem',
// // // // // // //               background: '#f8fafc'
// // // // // // //             }}>
// // // // // // //               <div style={{
// // // // // // //                 background: 'white',
// // // // // // //                 borderRadius: '12px',
// // // // // // //                 padding: '2rem',
// // // // // // //                 marginBottom: '1.5rem',
// // // // // // //                 boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
// // // // // // //               }}>
// // // // // // //                 <div style={{
// // // // // // //                   display: 'flex',
// // // // // // //                   justifyContent: 'space-between',
// // // // // // //                   alignItems: 'flex-start',
// // // // // // //                   marginBottom: '1rem'
// // // // // // //                 }}>
// // // // // // //                   <div>
// // // // // // //                     <h2 style={{
// // // // // // //                       margin: '0 0 0.5rem 0',
// // // // // // //                       fontSize: '1.75rem',
// // // // // // //                       fontWeight: '600',
// // // // // // //                       color: '#1e293b'
// // // // // // //                     }}>
// // // // // // //                       {selectedStore.name}
// // // // // // //                     </h2>
// // // // // // //                     <p style={{
// // // // // // //                       margin: '0 0 0.75rem 0',
// // // // // // //                       color: '#64748b',
// // // // // // //                       fontSize: '0.95rem'
// // // // // // //                     }}>
// // // // // // //                       {selectedStore.address}
// // // // // // //                     </p>
// // // // // // //                     <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
// // // // // // //                       <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#64748b', fontSize: '0.875rem' }}>
// // // // // // //                         <Phone size={16} />
// // // // // // //                         {selectedStore.phone}
// // // // // // //                       </div>
// // // // // // //                       <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#64748b', fontSize: '0.875rem' }}>
// // // // // // //                         <Clock size={16} />
// // // // // // //                         {selectedStore.openingTime} - {selectedStore.closingTime}
// // // // // // //                       </div>
// // // // // // //                       <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#64748b', fontSize: '0.875rem' }}>
// // // // // // //                         <Calendar size={16} />
// // // // // // //                         Last Visit: {selectedStore.kpis.lastVisit}
// // // // // // //                       </div>
// // // // // // //                     </div>
// // // // // // //                   </div>
// // // // // // //                   <span style={{
// // // // // // //                     padding: '0.5rem 1.25rem',
// // // // // // //                     borderRadius: '20px',
// // // // // // //                     fontSize: '0.875rem',
// // // // // // //                     fontWeight: '600',
// // // // // // //                     background: selectedStore.status === 'open' ? '#dcfce7' : '#fee2e2',
// // // // // // //                     color: selectedStore.status === 'open' ? '#166534' : '#991b1b'
// // // // // // //                   }}>
// // // // // // //                     {selectedStore.status === 'open' ? 'OPEN' : 'CLOSED'}
// // // // // // //                   </span>
// // // // // // //                 </div>
// // // // // // //               </div>

// // // // // // //               <div style={{
// // // // // // //                 display: 'grid',
// // // // // // //                 gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
// // // // // // //                 gap: '1.5rem',
// // // // // // //                 marginBottom: '1.5rem'
// // // // // // //               }}>
// // // // // // //                 <div style={{
// // // // // // //                   background: 'linear-gradient(135deg, #0066cc 0%, #004d99 100%)',
// // // // // // //                   color: 'white',
// // // // // // //                   padding: '1.5rem',
// // // // // // //                   borderRadius: '12px',
// // // // // // //                   boxShadow: '0 4px 6px rgba(0,102,204,0.2)'
// // // // // // //                 }}>
// // // // // // //                   <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
// // // // // // //                     <DollarSign size={24} />
// // // // // // //                     <span style={{ fontSize: '0.875rem', opacity: 0.9 }}>Daily Sales</span>
// // // // // // //                   </div>
// // // // // // //                   <div style={{ fontSize: '2rem', fontWeight: '700' }}>
// // // // // // //                     {formatCurrency(selectedStore.kpis.dailySales)}
// // // // // // //                   </div>
// // // // // // //                 </div>

// // // // // // //                 <div style={{
// // // // // // //                   background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
// // // // // // //                   color: 'white',
// // // // // // //                   padding: '1.5rem',
// // // // // // //                   borderRadius: '12px',
// // // // // // //                   boxShadow: '0 4px 6px rgba(16,185,129,0.2)'
// // // // // // //                 }}>
// // // // // // //                   <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
// // // // // // //                     <TrendingUp size={24} />
// // // // // // //                     <span style={{ fontSize: '0.875rem', opacity: 0.9 }}>Monthly Sales</span>
// // // // // // //                   </div>
// // // // // // //                   <div style={{ fontSize: '2rem', fontWeight: '700' }}>
// // // // // // //                     {formatCurrency(selectedStore.kpis.monthlySales)}
// // // // // // //                   </div>
// // // // // // //                 </div>

// // // // // // //                 <div style={{
// // // // // // //                   background: 'linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)',
// // // // // // //                   color: 'white',
// // // // // // //                   padding: '1.5rem',
// // // // // // //                   borderRadius: '12px',
// // // // // // //                   boxShadow: '0 4px 6px rgba(139,92,246,0.2)'
// // // // // // //                 }}>
// // // // // // //                   <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
// // // // // // //                     <Users size={24} />
// // // // // // //                     <span style={{ fontSize: '0.875rem', opacity: 0.9 }}>Daily Footfall</span>
// // // // // // //                   </div>
// // // // // // //                   <div style={{ fontSize: '2rem', fontWeight: '700' }}>
// // // // // // //                     {selectedStore.kpis.footfall}
// // // // // // //                   </div>
// // // // // // //                 </div>

// // // // // // //                 <div style={{
// // // // // // //                   background: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
// // // // // // //                   color: 'white',
// // // // // // //                   padding: '1.5rem',
// // // // // // //                   borderRadius: '12px',
// // // // // // //                   boxShadow: '0 4px 6px rgba(245,158,11,0.2)'
// // // // // // //                 }}>
// // // // // // //                   <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
// // // // // // //                     <DollarSign size={24} />
// // // // // // //                     <span style={{ fontSize: '0.875rem', opacity: 0.9 }}>Avg Ticket Size</span>
// // // // // // //                   </div>
// // // // // // //                   <div style={{ fontSize: '2rem', fontWeight: '700' }}>
// // // // // // //                     {formatCurrency(selectedStore.kpis.averageTicketSize)}
// // // // // // //                   </div>
// // // // // // //                 </div>
// // // // // // //               </div>

// // // // // // //               <div style={{
// // // // // // //                 display: 'grid',
// // // // // // //                 gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
// // // // // // //                 gap: '1.5rem'
// // // // // // //               }}>
// // // // // // //                 <div style={{
// // // // // // //                   background: 'white',
// // // // // // //                   borderRadius: '12px',
// // // // // // //                   padding: '1.5rem',
// // // // // // //                   boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
// // // // // // //                 }}>
// // // // // // //                   <div style={{
// // // // // // //                     display: 'flex',
// // // // // // //                     alignItems: 'center',
// // // // // // //                     gap: '0.75rem',
// // // // // // //                     marginBottom: '1.5rem'
// // // // // // //                   }}>
// // // // // // //                     <Package size={20} style={{ color: '#0066cc' }} />
// // // // // // //                     <h3 style={{
// // // // // // //                       margin: 0,
// // // // // // //                       fontSize: '1.125rem',
// // // // // // //                       fontWeight: '600',
// // // // // // //                       color: '#1e293b'
// // // // // // //                     }}>
// // // // // // //                       Inventory Status
// // // // // // //                     </h3>
// // // // // // //                   </div>
// // // // // // //                   <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
// // // // // // //                     {Object.entries(selectedStore.kpis.inventory).map(([product, percentage]) => (
// // // // // // //                       <div key={product}>
// // // // // // //                         <div style={{
// // // // // // //                           display: 'flex',
// // // // // // //                           justifyContent: 'space-between',
// // // // // // //                           marginBottom: '0.5rem'
// // // // // // //                         }}>
// // // // // // //                           <span style={{
// // // // // // //                             fontSize: '0.875rem',
// // // // // // //                             fontWeight: '500',
// // // // // // //                             color: '#475569',
// // // // // // //                             textTransform: 'capitalize'
// // // // // // //                           }}>
// // // // // // //                             {product}
// // // // // // //                           </span>
// // // // // // //                           <span style={{
// // // // // // //                             fontSize: '0.875rem',
// // // // // // //                             fontWeight: '600',
// // // // // // //                             color: percentage > 80 ? '#10b981' : percentage > 60 ? '#f59e0b' : '#ef4444'
// // // // // // //                           }}>
// // // // // // //                             {percentage}%
// // // // // // //                           </span>
// // // // // // //                         </div>
// // // // // // //                         <div style={{
// // // // // // //                           width: '100%',
// // // // // // //                           height: '8px',
// // // // // // //                           background: '#f1f5f9',
// // // // // // //                           borderRadius: '4px',
// // // // // // //                           overflow: 'hidden'
// // // // // // //                         }}>
// // // // // // //                           <div style={{
// // // // // // //                             width: `${percentage}%`,
// // // // // // //                             height: '100%',
// // // // // // //                             background: percentage > 80 ? '#10b981' : percentage > 60 ? '#f59e0b' : '#ef4444',
// // // // // // //                             borderRadius: '4px',
// // // // // // //                             transition: 'width 0.3s'
// // // // // // //                           }}></div>
// // // // // // //                         </div>
// // // // // // //                       </div>
// // // // // // //                     ))}
// // // // // // //                   </div>
// // // // // // //                 </div>

// // // // // // //                 <div style={{
// // // // // // //                   background: 'white',
// // // // // // //                   borderRadius: '12px',
// // // // // // //                   padding: '1.5rem',
// // // // // // //                   boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
// // // // // // //                 }}>
// // // // // // //                   <div style={{
// // // // // // //                     display: 'flex',
// // // // // // //                     alignItems: 'center',
// // // // // // //                     gap: '0.75rem',
// // // // // // //                     marginBottom: '1.5rem'
// // // // // // //                   }}>
// // // // // // //                     <Star size={20} style={{ color: '#f59e0b' }} />
// // // // // // //                     <h3 style={{
// // // // // // //                       margin: 0,
// // // // // // //                       fontSize: '1.125rem',
// // // // // // //                       fontWeight: '600',
// // // // // // //                       color: '#1e293b'
// // // // // // //                     }}>
// // // // // // //                       Performance Metrics
// // // // // // //                     </h3>
// // // // // // //                   </div>
// // // // // // //                   <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
// // // // // // //                     <div>
// // // // // // //                       <div style={{
// // // // // // //                         display: 'flex',
// // // // // // //                         justifyContent: 'space-between',
// // // // // // //                         marginBottom: '0.5rem'
// // // // // // //                       }}>
// // // // // // //                         <span style={{ fontSize: '0.875rem', color: '#64748b' }}>
// // // // // // //                           Customer Satisfaction
// // // // // // //                         </span>
// // // // // // //                         <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
// // // // // // //                           <Star size={16} style={{ fill: '#f59e0b', color: '#f59e0b' }} />
// // // // // // //                           <span style={{
// // // // // // //                             fontSize: '1.125rem',
// // // // // // //                             fontWeight: '700',
// // // // // // //                             color: '#1e293b'
// // // // // // //                           }}>
// // // // // // //                             {selectedStore.kpis.customerSatisfaction}/5
// // // // // // //                           </span>
// // // // // // //                         </div>
// // // // // // //                       </div>
// // // // // // //                     </div>
// // // // // // //                     <div style={{
// // // // // // //                       padding: '1rem',
// // // // // // //                       background: '#fef3c7',
// // // // // // //                       borderRadius: '8px',
// // // // // // //                       border: '1px solid #fbbf24'
// // // // // // //                     }}>
// // // // // // //                       <div style={{
// // // // // // //                         fontSize: '0.75rem',
// // // // // // //                         fontWeight: '600',
// // // // // // //                         color: '#92400e',
// // // // // // //                         marginBottom: '0.25rem'
// // // // // // //                       }}>
// // // // // // //                         Stock Replenishment
// // // // // // //                       </div>
// // // // // // //                       <div style={{
// // // // // // //                         fontSize: '0.875rem',
// // // // // // //                         fontWeight: '500',
// // // // // // //                         color: '#78350f'
// // // // // // //                       }}>
// // // // // // //                         {selectedStore.kpis.stockReplenishment}
// // // // // // //                       </div>
// // // // // // //                     </div>
// // // // // // //                   </div>
// // // // // // //                 </div>
// // // // // // //               </div>
// // // // // // //             </div>
// // // // // // //           ) : (
// // // // // // //             <div style={{
// // // // // // //               display: 'flex',
// // // // // // //               alignItems: 'center',
// // // // // // //               justifyContent: 'center',
// // // // // // //               height: '100%',
// // // // // // //               color: '#64748b',
// // // // // // //               fontSize: '1.125rem'
// // // // // // //             }}>
// // // // // // //               Select a store to view its KPI dashboard
// // // // // // //             </div>
// // // // // // //           )}
// // // // // // //         </main>
// // // // // // //       </div>
// // // // // // //     </div>
// // // // // // //   );
// // // // // // // };

// // // // // // // export default App;
// // // // // // import React, { useState, useEffect } from 'react';
// // // // // // import { MapPin, Navigation, TrendingUp, Users, DollarSign, Package, Star, Clock, Phone, Calendar } from 'lucide-react';

// // // // // // const API_BASE_URL = 'http://localhost:3001/api';
// // // // // // const GOOGLE_MAPS_API_KEY = 'AIzaSyBiXsMRxc7fLffJBQTzDhaTTBSxHux-Ygk';

// // // // // // const App = () => {
// // // // // //   const [stores, setStores] = useState([]);
// // // // // //   const [nearbyStores, setNearbyStores] = useState([]);
// // // // // //   const [selectedStore, setSelectedStore] = useState(null);
// // // // // //   const [userLocation, setUserLocation] = useState(null);
// // // // // //   const [map, setMap] = useState(null);
// // // // // //   const [markers, setMarkers] = useState([]);
// // // // // //   const [loading, setLoading] = useState(true);
// // // // // //   const [viewMode, setViewMode] = useState('map'); // 'map' or 'dashboard'
// // // // // //   const [locationError, setLocationError] = useState(null);
// // // // // //   const [watchId, setWatchId] = useState(null);
// // // // // //   const [userMarker, setUserMarker] = useState(null);

// // // // // //   useEffect(() => {
// // // // // //     // Inject Google Maps script
// // // // // //     const script = document.createElement('script');
// // // // // //     script.src = `https://maps.googleapis.com/maps/api/js?key=${GOOGLE_MAPS_API_KEY}`;
// // // // // //     script.async = true;
// // // // // //     script.onload = () => {
// // // // // //       initMap();
// // // // // //     };
// // // // // //     document.head.appendChild(script);

// // // // // //     return () => {
// // // // // //       // Cleanup
// // // // // //       if (document.head.contains(script)) {
// // // // // //         document.head.removeChild(script);
// // // // // //       }
// // // // // //       if (watchId !== null) {
// // // // // //         navigator.geolocation.clearWatch(watchId);
// // // // // //       }
// // // // // //     };
// // // // // //   }, []);

// // // // // //   useEffect(() => {
// // // // // //     // This effect ensures the map is centered on the user's location
// // // // // //     // and that store checks run once stores are loaded.
// // // // // //     if (userLocation && map && userMarker) {
// // // // // //       map.setCenter(userLocation);
// // // // // //       userMarker.setPosition(userLocation);
// // // // // //       if (stores.length > 0) {
// // // // // //         // Run initial nearby check after everything is loaded
// // // // // //         checkNearbyStores(userLocation);
// // // // // //       }
// // // // // //     }
// // // // // //   }, [userLocation, map, userMarker, stores]); // Added stores to dependency array

// // // // // //   const initMap = () => {
// // // // // //     console.log('Initializing map and requesting location...');
// // // // // //     setLoading(true);

// // // // // //     if (!navigator.geolocation) {
// // // // // //       console.error('Geolocation is not supported by your browser');
// // // // // //       setLocationError('Geolocation is not supported by your browser. Please use a modern browser with GPS support.');
// // // // // //       setLoading(false);
// // // // // //       return;
// // // // // //     }

// // // // // //     // Get initial position first
// // // // // //     navigator.geolocation.getCurrentPosition(
// // // // // //       (position) => {
// // // // // //         console.log('Initial location obtained:', position.coords);
// // // // // //         const userPos = {
// // // // // //           lat: position.coords.latitude,
// // // // // //           lng: position.coords.longitude
// // // // // //         };
// // // // // //         setUserLocation(userPos);
// // // // // //         setLocationError(null);

// // // // // //         // Map initialization must happen here after position is obtained
// // // // // //         const mapInstance = new window.google.maps.Map(document.getElementById('map'), {
// // // // // //           center: userPos,
// // // // // //           zoom: 15,
// // // // // //           styles: [
// // // // // //             {
// // // // // //               featureType: 'poi',
// // // // // //               elementType: 'labels',
// // // // // //               stylers: [{ visibility: 'off' }]
// // // // // //             }
// // // // // //           ]
// // // // // //         });

// // // // // //         // Create user marker
// // // // // //         const marker = new window.google.maps.Marker({
// // // // // //           position: userPos,
// // // // // //           map: mapInstance,
// // // // // //           icon: {
// // // // // //             path: window.google.maps.SymbolPath.CIRCLE,
// // // // // //             scale: 12,
// // // // // //             fillColor: '#4285F4',
// // // // // //             fillOpacity: 1,
// // // // // //             strokeColor: '#ffffff',
// // // // // //             strokeWeight: 4
// // // // // //           },
// // // // // //           title: 'Your Location',
// // // // // //           zIndex: 1000
// // // // // //         });
// // // // // //         setUserMarker(marker);

// // // // // //         setMap(mapInstance);
// // // // // //         fetchStoresAndDisplay(mapInstance, userPos);

// // // // // //         // Start real-time tracking
// // // // // //         startLocationTracking(mapInstance, marker);
// // // // // //       },
// // // // // //       (error) => {
// // // // // //         console.error('Geolocation error:', error.code, error.message);
// // // // // //         let errorMsg = '';
// // // // // //         switch(error.code) {
// // // // // //           case error.PERMISSION_DENIED:
// // // // // //             errorMsg = '❌ Location permission denied. Please enable location access in your browser settings and reload the page.';
// // // // // //             break;
// // // // // //           case error.POSITION_UNAVAILABLE:
// // // // // //             errorMsg = '❌ Location information is unavailable. Please check your device GPS settings.';
// // // // // //             break;
// // // // // //           case error.TIMEOUT:
// // // // // //             errorMsg = '❌ Location request timed out. Please check your internet connection.';
// // // // // //             break;
// // // // // //           default:
// // // // // //             errorMsg = '❌ An unknown error occurred while getting your location.';
// // // // // //         }
// // // // // //         setLocationError(errorMsg);
// // // // // //         setLoading(false);
// // // // // //       },
// // // // // //       {
// // // // // //         enableHighAccuracy: true,
// // // // // //         timeout: 15000,
// // // // // //         maximumAge: 0
// // // // // //       }
// // // // // //     );
// // // // // //   };

// // // // // //   const startLocationTracking = (mapInstance, marker) => {
// // // // // //     console.log('Starting real-time GPS tracking...');
    
// // // // // //     const id = navigator.geolocation.watchPosition(
// // // // // //       (position) => {
// // // // // //         const newPos = {
// // // // // //           lat: position.coords.latitude,
// // // // // //           lng: position.coords.longitude
// // // // // //         };
        
// // // // // //         console.log('Location updated:', newPos);
// // // // // //         setUserLocation(newPos);
        
// // // // // //         // Update marker position
// // // // // //         marker.setPosition(newPos);
        
// // // // // //         // Check if near any store
// // // // // //         checkNearbyStores(newPos);
// // // // // //       },
// // // // // //       (error) => {
// // // // // //         console.error('Tracking error:', error.message);
// // // // // //       },
// // // // // //       {
// // // // // //         enableHighAccuracy: true,
// // // // // //         timeout: 10000,
// // // // // //         maximumAge: 0
// // // // // //       }
// // // // // //     );
    
// // // // // //     setWatchId(id);
// // // // // //   };

// // // // // //   const checkNearbyStores = (currentPos) => {
// // // // // //     if (stores.length === 0) return; // Don't check if stores not loaded yet
    
// // // // // //     stores.forEach(store => {
// // // // // //       const distance = calculateDistance(
// // // // // //         currentPos.lat,
// // // // // //         currentPos.lng,
// // // // // //         store.latitude,
// // // // // //         store.longitude
// // // // // //       );
      
// // // // // //       // Auto-open dashboard if within 100 meters
// // // // // //       if (distance < 0.1 && (!selectedStore || selectedStore.id !== store.id)) {
// // // // // //         console.log(`You are near ${store.name}!`);
// // // // // //         handleStoreSelect(store);
// // // // // //         recordVisit(store.id);
// // // // // //       }
// // // // // //     });
// // // // // //   };

// // // // // //   // Removed useDefaultLocation as per console log

// // // // // //   const fetchStoresAndDisplay = async (mapInstance, userPos) => {
// // // // // //     try {
// // // // // //       const response = await fetch(`${API_BASE_URL}/stores`);
// // // // // //       const allStores = await response.json();
// // // // // //       setStores(allStores);

// // // // // //       const nearbyResponse = await fetch(
// // // // // //         `${API_BASE_URL}/stores/nearby?lat=${userPos.lat}&lng=${userPos.lng}&radius=10`
// // // // // //       );
// // // // // //       const nearby = await nearbyResponse.json();
// // // // // //       setNearbyStores(nearby);

// // // // // //       displayStoreMarkers(mapInstance, allStores, userPos);
// // // // // //       setLoading(false);
// // // // // //     } catch (error) {
// // // // // //       console.error('Error fetching stores:', error);
// // // // // //       setLoading(false);
// // // // // //     }
// // // // // //   };

// // // // // //   const displayStoreMarkers = (mapInstance, storesToDisplay) => {
// // // // // //     markers.forEach(marker => marker.setMap(null));
// // // // // //     const newMarkers = [];

// // // // // //     storesToDisplay.forEach(store => {
// // // // // //       const markerColor = store.status === 'open' ? '#10b981' : '#ef4444';
// // // // // //       const svgMarker = `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32">
// // // // // //         <circle cx="16" cy="16" r="14" fill="${markerColor}" stroke="white" stroke-width="2"/>
// // // // // //         <text x="16" y="21" font-size="16" text-anchor="middle" fill="white" font-weight="bold">M</text>
// // // // // //       </svg>`;

// // // // // //       const marker = new window.google.maps.Marker({
// // // // // //         position: { lat: store.latitude, lng: store.longitude },
// // // // // //         map: mapInstance,
// // // // // //         title: store.name,
// // // // // //         icon: {
// // // // // //           url: 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svgMarker),
// // // // // //           scaledSize: new window.google.maps.Size(32, 32)
// // // // // //         }
// // // // // //       });

// // // // // //       marker.addListener('click', () => {
// // // // // //         handleStoreSelect(store);
// // // // // //       });

// // // // // //       newMarkers.push(marker);
// // // // // //     });

// // // // // //     setMarkers(newMarkers);
// // // // // //   };

// // // // // //   const handleStoreSelect = (store) => {
// // // // // //     setSelectedStore(store);
// // // // // //     setViewMode('dashboard');
// // // // // //   };

// // // // // //   const calculateDistance = (lat1, lon1, lat2, lon2) => {
// // // // // //     const R = 6371;
// // // // // //     const dLat = (lat2 - lat1) * Math.PI / 180;
// // // // // //     const dLon = (lon2 - lon1) * Math.PI / 180;
// // // // // //     const a = 
// // // // // //       Math.sin(dLat/2) * Math.sin(dLat/2) +
// // // // // //       Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
// // // // // //       Math.sin(dLon/2) * Math.sin(dLon/2);
// // // // // //     const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
// // // // // //     return R * c;
// // // // // //   };

// // // // // //   const recordVisit = async (storeId) => {
// // // // // //     try {
// // // // // //       await fetch(`${API_BASE_URL}/stores/${storeId}/visit`, {
// // // // // //         method: 'POST'
// // // // // //       });
// // // // // //     } catch (error) {
// // // // // //       console.error('Error recording visit:', error);
// // // // // //     }
// // // // // //   };

// // // // // //   const formatCurrency = (amount) => {
// // // // // //     return new Intl.NumberFormat('en-IN', {
// // // // // //       style: 'currency',
// // // // // //       currency: 'INR',
// // // // // //       maximumFractionDigits: 0
// // // // // //     }).format(amount);
// // // // // //   };

// // // // // //   return (
// // // // // //     <div style={{ 
// // // // // //       fontFamily: 'system-ui, -apple-system, sans-serif',
// // // // // //       height: '100vh',
// // // // // //       display: 'flex',
// // // // // //       flexDirection: 'column',
// // // // // //       background: '#f8fafc'
// // // // // //     }}>
// // // // // //       <header style={{
// // // // // //         background: 'linear-gradient(135deg, #0066cc 0%, #004d99 100%)',
// // // // // //         color: 'white',
// // // // // //         padding: '1rem 2rem',
// // // // // //         boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
// // // // // //       }}>
// // // // // //         <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
// // // // // //           <div style={{
// // // // // //             width: '48px',
// // // // // //             height: '48px',
// // // // // //             background: 'white',
// // // // // //             borderRadius: '12px',
// // // // // //             display: 'flex',
// // // // // //             alignItems: 'center',
// // // // // //             justifyContent: 'center',
// // // // // //             fontSize: '24px',
// // // // // //             fontWeight: 'bold',
// // // // // //             color: '#0066cc'
// // // // // //           }}>
// // // // // //             MD
// // // // // //           </div>
// // // // // //           <div>
// // // // // //             <h1 style={{ margin: 0, fontSize: '1.5rem', fontWeight: '600' }}>
// // // // // //               Mother Dairy Store Locator
// // // // // //             </h1>
// // // // // //             <p style={{ margin: 0, fontSize: '0.875rem', opacity: 0.9 }}>
// // // // // //               Store Executive Dashboard
// // // // // //             </p>
// // // // // //           </div>
// // // // // //         </div>
// // // // // //       </header>

// // // // // //       {locationError && (
// // // // // //         <div style={{
// // // // // //           background: '#fee2e2',
// // // // // //           color: '#991b1b',
// // // // // //           padding: '1rem 2rem',
// // // // // //           textAlign: 'center',
// // // // // //           fontSize: '0.875rem',
// // // // // //           fontWeight: '500',
// // // // // //           borderBottom: '2px solid #ef4444'
// // // // // //         }}>
// // // // // //           {locationError}
// // // // // //           <div style={{ marginTop: '0.5rem', fontSize: '0.8rem' }}>
// // // // // //             💡 Tip: Check browser address bar for location permission settings
// // // // // //           </div>
// // // // // //         </div>
// // // // // //       )}

// // // // // //       {userLocation && !locationError && (
// // // // // //         <div style={{
// // // // // //           background: '#dcfce7',
// // // // // //           color: '#166534',
// // // // // //           padding: '0.75rem 2rem',
// // // // // //           textAlign: 'center',
// // // // // //           fontSize: '0.875rem',
// // // // // //           fontWeight: '500',
// // // // // //           borderBottom: '2px solid #10b981'
// // // // // //         }}>
// // // // // //           🟢 Real-time GPS tracking active - Your location is being monitored
// // // // // //         </div>
// // // // // //       )}

// // // // // //       <div style={{ display: 'flex', flex: 1, overflow: 'hidden' }}>
// // // // // //         <aside style={{
// // // // // //           width: '320px',
// // // // // //           background: 'white',
// // // // // //           borderRight: '1px solid #e2e8f0',
// // // // // //           overflowY: 'auto',
// // // // // //           display: 'flex',
// // // // // //           flexDirection: 'column'
// // // // // //         }}>
// // // // // //           <div style={{ padding: '1.5rem' }}>
// // // // // //             <div style={{
// // // // // //               display: 'flex',
// // // // // //               gap: '0.5rem',
// // // // // //               marginBottom: '1.5rem'
// // // // // //             }}>
// // // // // //               <button
// // // // // //                 onClick={() => setViewMode('map')}
// // // // // //                 style={{
// // // // // //                   flex: 1,
// // // // // //                   padding: '0.75rem',
// // // // // //                   background: viewMode === 'map' ? '#0066cc' : '#f1f5f9',
// // // // // //                   color: viewMode === 'map' ? 'white' : '#475569',
// // // // // //                   border: 'none',
// // // // // //                   borderRadius: '8px',
// // // // // //                   cursor: 'pointer',
// // // // // //                   fontWeight: '500',
// // // // // //                   fontSize: '0.875rem',
// // // // // //                   transition: 'all 0.2s'
// // // // // //                 }}
// // // // // //               >
// // // // // //                 <MapPin size={16} style={{ marginRight: '0.5rem', verticalAlign: 'middle' }} />
// // // // // //                 Map View
// // // // // //               </button>
// // // // // //               <button
// // // // // //                 onClick={() => selectedStore && setViewMode('dashboard')}
// // // // // //                 disabled={!selectedStore}
// // // // // //                 style={{
// // // // // //                   flex: 1,
// // // // // //                   padding: '0.75rem',
// // // // // //                   background: viewMode === 'dashboard' ? '#0066cc' : '#f1f5f9',
// // // // // //                   color: viewMode === 'dashboard' ? 'white' : '#475569',
// // // // // //                   border: 'none',
// // // // // //                   borderRadius: '8px',
// // // // // //                   cursor: selectedStore ? 'pointer' : 'not-allowed',
// // // // // //                   fontWeight: '500',
// // // // // //                   fontSize: '0.875rem',
// // // // // //                   opacity: selectedStore ? 1 : 0.5,
// // // // // //                   transition: 'all 0.2s'
// // // // // //                 }}
// // // // // //               >
// // // // // //                 <TrendingUp size={16} style={{ marginRight: '0.5rem', verticalAlign: 'middle' }} />
// // // // // //                 Dashboard
// // // // // //               </button>
// // // // // //             </div>

// // // // // //             <h3 style={{
// // // // // //               margin: '0 0 1rem 0',
// // // // // //               fontSize: '1rem',
// // // // // //               fontWeight: '600',
// // // // // //               color: '#1e293b',
// // // // // //               display: 'flex',
// // // // // //               alignItems: 'center',
// // // // // //               gap: '0.5rem'
// // // // // //             }}>
// // // // // //               <Navigation size={18} />
// // // // // //               Nearby Stores ({nearbyStores.length})
// // // // // //             </h3>
// // // // // //           </div>

// // // // // //           <div style={{ flex: 1, overflowY: 'auto' }}>
// // // // // //             {loading ? (
// // // // // //               <div style={{ padding: '2rem', textAlign: 'center', color: '#64748b' }}>
// // // // // //                 Loading stores...
// // // // // //               </div>
// // // // // //             ) : nearbyStores.length === 0 ? (
// // // // // //               <div style={{ padding: '2rem', textAlign: 'center', color: '#64748b' }}>
// // // // // //                 No stores found nearby
// // // // // //               </div>
// // // // // //             ) : (
// // // // // //               nearbyStores.map(store => (
// // // // // //                 <div
// // // // // //                   key={store.id}
// // // // // //                   onClick={() => handleStoreSelect(store)}
// // // // // //                   style={{
// // // // // //                     padding: '1rem 1.5rem',
// // // // // //                     borderBottom: '1px solid #f1f5f9',
// // // // // //                     cursor: 'pointer',
// // // // // //                     background: selectedStore?.id === store.id ? '#eff6ff' : 'transparent',
// // // // // //                     transition: 'all 0.2s'
// // // // // //                   }}
// // // // // //                   onMouseEnter={(e) => {
// // // // // //                     if (selectedStore?.id !== store.id) {
// // // // // //                       e.currentTarget.style.background = '#f8fafc';
// // // // // //                     }
// // // // // //                   }}
// // // // // //                   onMouseLeave={(e) => {
// // // // // //                     if (selectedStore?.id !== store.id) {
// // // // // //                       e.currentTarget.style.background = 'transparent';
// // // // // //                     }
// // // // // //                   }}
// // // // // //                 >
// // // // // //                   <div style={{
// // // // // //                     display: 'flex',
// // // // // //                     justifyContent: 'space-between',
// // // // // //                     alignItems: 'flex-start',
// // // // // //                     marginBottom: '0.5rem'
// // // // // //                   }}>
// // // // // //                     <h4 style={{
// // // // // //                       margin: 0,
// // // // // //                       fontSize: '0.9rem',
// // // // // //                       fontWeight: '600',
// // // // // //                       color: '#1e293b'
// // // // // //                     }}>
// // // // // //                       {store.name}
// // // // // //                     </h4>
// // // // // //                     <span style={{
// // // // // //                       padding: '0.25rem 0.75rem',
// // // // // //                       borderRadius: '12px',
// // // // // //                       fontSize: '0.75rem',
// // // // // //                       fontWeight: '500',
// // // // // //                       background: store.status === 'open' ? '#dcfce7' : '#fee2e2',
// // // // // //                       color: store.status === 'open' ? '#166534' : '#991b1b'
// // // // // //                     }}>
// // // // // //                       {store.status === 'open' ? 'Open' : 'Closed'}
// // // // // //                     </span>
// // // // // //                   </div>
// // // // // //                   <p style={{
// // // // // //                     margin: '0 0 0.5rem 0',
// // // // // //                     fontSize: '0.8rem',
// // // // // //                     color: '#64748b',
// // // // // //                     lineHeight: '1.4'
// // // // // //                   }}>
// // // // // //                     {store.address}
// // // // // //                   </p>
// // // // // //                   <div style={{
// // // // // //                     display: 'flex',
// // // // // //                     justifyContent: 'space-between',
// // // // // //                     alignItems: 'center'
// // // // // //                   }}>
// // // // // //                     <span style={{
// // // // // //                       fontSize: '0.8rem',
// // // // // //                       color: '#0066cc',
// // // // // //                       fontWeight: '500'
// // // // // //                     }}>
// // // // // //                       {store.distance.toFixed(1)} km away
// // // // // //                     </span>
// // // // // //                     <span style={{
// // // // // //                       fontSize: '0.75rem',
// // // // // //                       color: '#64748b'
// // // // // //                     }}>
// // // // // //                       {store.openingTime} - {store.closingTime}
// // // // // //                     </span>
// // // // // //                   </div>
// // // // // //                 </div>
// // // // // //               ))
// // // // // //             )}
// // // // // //           </div>
// // // // // //         </aside>

// // // // // //         <main style={{ flex: 1, position: 'relative', overflow: 'hidden' }}>
// // // // // //           {/* CORRECTION HERE:
// // // // // //             The map div's display style is now conditionally set.
// // // // // //             When viewMode is 'dashboard', its display is set to 'none' 
// // // // // //             to ensure it doesn't occupy space or show underneath the dashboard content.
// // // // // //           */}
// // // // // //           <div 
// // // // // //             id="map" 
// // // // // //             style={{ 
// // // // // //               width: '100%', 
// // // // // //               height: '100%', 
// // // // // //               display: viewMode === 'map' ? 'block' : 'none' 
// // // // // //             }}
// // // // // //           ></div>

// // // // // //           {viewMode === 'dashboard' && (
// // // // // //             selectedStore ? (
// // // // // //               <div style={{
// // // // // //                 display: 'block',
// // // // // //                 height: '100%',
// // // // // //                 overflowY: 'auto',
// // // // // //                 padding: '2rem',
// // // // // //                 background: '#f8fafc'
// // // // // //               }}>
// // // // // //                 <div style={{
// // // // // //                   background: 'white',
// // // // // //                   borderRadius: '12px',
// // // // // //                   padding: '2rem',
// // // // // //                   marginBottom: '1.5rem',
// // // // // //                   boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
// // // // // //                 }}>
// // // // // //                   <div style={{
// // // // // //                     display: 'flex',
// // // // // //                     justifyContent: 'space-between',
// // // // // //                     alignItems: 'flex-start',
// // // // // //                     marginBottom: '1rem'
// // // // // //                   }}>
// // // // // //                     <div>
// // // // // //                       <h2 style={{
// // // // // //                         margin: '0 0 0.5rem 0',
// // // // // //                         fontSize: '1.75rem',
// // // // // //                         fontWeight: '600',
// // // // // //                         color: '#1e293b'
// // // // // //                       }}>
// // // // // //                         {selectedStore.name}
// // // // // //                       </h2>
// // // // // //                       <p style={{
// // // // // //                         margin: '0 0 0.75rem 0',
// // // // // //                         color: '#64748b',
// // // // // //                         fontSize: '0.95rem'
// // // // // //                       }}>
// // // // // //                         {selectedStore.address}
// // // // // //                       </p>
// // // // // //                       <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
// // // // // //                         <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#64748b', fontSize: '0.875rem' }}>
// // // // // //                           <Phone size={16} />
// // // // // //                           {selectedStore.phone}
// // // // // //                         </div>
// // // // // //                         <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#64748b', fontSize: '0.875rem' }}>
// // // // // //                           <Clock size={16} />
// // // // // //                           {selectedStore.openingTime} - {selectedStore.closingTime}
// // // // // //                         </div>
// // // // // //                         <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#64748b', fontSize: '0.875rem' }}>
// // // // // //                           <Calendar size={16} />
// // // // // //                           Last Visit: {selectedStore.kpis.lastVisit}
// // // // // //                         </div>
// // // // // //                       </div>
// // // // // //                     </div>
// // // // // //                     <span style={{
// // // // // //                       padding: '0.5rem 1.25rem',
// // // // // //                       borderRadius: '20px',
// // // // // //                       fontSize: '0.875rem',
// // // // // //                       fontWeight: '600',
// // // // // //                       background: selectedStore.status === 'open' ? '#dcfce7' : '#fee2e2',
// // // // // //                       color: selectedStore.status === 'open' ? '#166534' : '#991b1b'
// // // // // //                     }}>
// // // // // //                       {selectedStore.status === 'open' ? 'OPEN' : 'CLOSED'}
// // // // // //                     </span>
// // // // // //                   </div>
// // // // // //                 </div>

// // // // // //                 <div style={{
// // // // // //                   display: 'grid',
// // // // // //                   gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
// // // // // //                   gap: '1.5rem',
// // // // // //                   marginBottom: '1.5rem'
// // // // // //                 }}>
// // // // // //                   <div style={{
// // // // // //                     background: 'linear-gradient(135deg, #0066cc 0%, #004d99 100%)',
// // // // // //                     color: 'white',
// // // // // //                     padding: '1.5rem',
// // // // // //                     borderRadius: '12px',
// // // // // //                     boxShadow: '0 4px 6px rgba(0,102,204,0.2)'
// // // // // //                   }}>
// // // // // //                     <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
// // // // // //                       <DollarSign size={24} />
// // // // // //                       <span style={{ fontSize: '0.875rem', opacity: 0.9 }}>Daily Sales</span>
// // // // // //                     </div>
// // // // // //                     <div style={{ fontSize: '2rem', fontWeight: '700' }}>
// // // // // //                       {formatCurrency(selectedStore.kpis.dailySales)}
// // // // // //                     </div>
// // // // // //                   </div>

// // // // // //                   <div style={{
// // // // // //                     background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
// // // // // //                     color: 'white',
// // // // // //                     padding: '1.5rem',
// // // // // //                     borderRadius: '12px',
// // // // // //                     boxShadow: '0 4px 6px rgba(16,185,129,0.2)'
// // // // // //                   }}>
// // // // // //                     <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
// // // // // //                       <TrendingUp size={24} />
// // // // // //                       <span style={{ fontSize: '0.875rem', opacity: 0.9 }}>Monthly Sales</span>
// // // // // //                     </div>
// // // // // //                     <div style={{ fontSize: '2rem', fontWeight: '700' }}>
// // // // // //                       {formatCurrency(selectedStore.kpis.monthlySales)}
// // // // // //                     </div>
// // // // // //                   </div>

// // // // // //                   <div style={{
// // // // // //                     background: 'linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)',
// // // // // //                     color: 'white',
// // // // // //                     padding: '1.5rem',
// // // // // //                     borderRadius: '12px',
// // // // // //                     boxShadow: '0 4px 6px rgba(139,92,246,0.2)'
// // // // // //                   }}>
// // // // // //                     <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
// // // // // //                       <Users size={24} />
// // // // // //                       <span style={{ fontSize: '0.875rem', opacity: 0.9 }}>Daily Footfall</span>
// // // // // //                     </div>
// // // // // //                     <div style={{ fontSize: '2rem', fontWeight: '700' }}>
// // // // // //                       {selectedStore.kpis.footfall}
// // // // // //                     </div>
// // // // // //                   </div>

// // // // // //                   <div style={{
// // // // // //                     background: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
// // // // // //                     color: 'white',
// // // // // //                     padding: '1.5rem',
// // // // // //                     borderRadius: '12px',
// // // // // //                     boxShadow: '0 4px 6px rgba(245,158,11,0.2)'
// // // // // //                   }}>
// // // // // //                     <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
// // // // // //                       <DollarSign size={24} />
// // // // // //                       <span style={{ fontSize: '0.875rem', opacity: 0.9 }}>Avg Ticket Size</span>
// // // // // //                     </div>
// // // // // //                     <div style={{ fontSize: '2rem', fontWeight: '700' }}>
// // // // // //                       {formatCurrency(selectedStore.kpis.averageTicketSize)}
// // // // // //                     </div>
// // // // // //                   </div>
// // // // // //                 </div>

// // // // // //                 <div style={{
// // // // // //                   display: 'grid',
// // // // // //                   gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
// // // // // //                   gap: '1.5rem'
// // // // // //                 }}>
// // // // // //                   <div style={{
// // // // // //                     background: 'white',
// // // // // //                     borderRadius: '12px',
// // // // // //                     padding: '1.5rem',
// // // // // //                     boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
// // // // // //                   }}>
// // // // // //                     <div style={{
// // // // // //                       display: 'flex',
// // // // // //                       alignItems: 'center',
// // // // // //                       gap: '0.75rem',
// // // // // //                       marginBottom: '1.5rem'
// // // // // //                     }}>
// // // // // //                       <Package size={20} style={{ color: '#0066cc' }} />
// // // // // //                       <h3 style={{
// // // // // //                         margin: 0,
// // // // // //                         fontSize: '1.125rem',
// // // // // //                         fontWeight: '600',
// // // // // //                         color: '#1e293b'
// // // // // //                       }}>
// // // // // //                         Inventory Status
// // // // // //                       </h3>
// // // // // //                     </div>
// // // // // //                     <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
// // // // // //                       {Object.entries(selectedStore.kpis.inventory).map(([product, percentage]) => (
// // // // // //                         <div key={product}>
// // // // // //                           <div style={{
// // // // // //                             display: 'flex',
// // // // // //                             justifyContent: 'space-between',
// // // // // //                             marginBottom: '0.5rem'
// // // // // //                           }}>
// // // // // //                             <span style={{
// // // // // //                               fontSize: '0.875rem',
// // // // // //                               fontWeight: '500',
// // // // // //                               color: '#475569',
// // // // // //                               textTransform: 'capitalize'
// // // // // //                             }}>
// // // // // //                               {product}
// // // // // //                             </span>
// // // // // //                             <span style={{
// // // // // //                               fontSize: '0.875rem',
// // // // // //                               fontWeight: '600',
// // // // // //                               color: percentage > 80 ? '#10b981' : percentage > 60 ? '#f59e0b' : '#ef4444'
// // // // // //                             }}>
// // // // // //                               {percentage}%
// // // // // //                             </span>
// // // // // //                           </div>
// // // // // //                           <div style={{
// // // // // //                             width: '100%',
// // // // // //                             height: '8px',
// // // // // //                             background: '#f1f5f9',
// // // // // //                             borderRadius: '4px',
// // // // // //                             overflow: 'hidden'
// // // // // //                           }}>
// // // // // //                             <div style={{
// // // // // //                               width: `${percentage}%`,
// // // // // //                               height: '100%',
// // // // // //                               background: percentage > 80 ? '#10b981' : percentage > 60 ? '#f59e0b' : '#ef4444',
// // // // // //                               borderRadius: '4px',
// // // // // //                               transition: 'width 0.3s'
// // // // // //                             }}></div>
// // // // // //                           </div>
// // // // // //                         </div>
// // // // // //                       ))}
// // // // // //                     </div>
// // // // // //                   </div>

// // // // // //                   <div style={{
// // // // // //                     background: 'white',
// // // // // //                     borderRadius: '12px',
// // // // // //                     padding: '1.5rem',
// // // // // //                     boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
// // // // // //                   }}>
// // // // // //                     <div style={{
// // // // // //                       display: 'flex',
// // // // // //                       alignItems: 'center',
// // // // // //                       gap: '0.75rem',
// // // // // //                       marginBottom: '1.5rem'
// // // // // //                     }}>
// // // // // //                       <Star size={20} style={{ color: '#f59e0b' }} />
// // // // // //                       <h3 style={{
// // // // // //                         margin: 0,
// // // // // //                         fontSize: '1.125rem',
// // // // // //                         fontWeight: '600',
// // // // // //                         color: '#1e293b'
// // // // // //                       }}>
// // // // // //                         Performance Metrics
// // // // // //                       </h3>
// // // // // //                     </div>
// // // // // //                     <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
// // // // // //                       <div>
// // // // // //                         <div style={{
// // // // // //                           display: 'flex',
// // // // // //                           justifyContent: 'space-between',
// // // // // //                           marginBottom: '0.5rem'
// // // // // //                         }}>
// // // // // //                           <span style={{ fontSize: '0.875rem', color: '#64748b' }}>
// // // // // //                             Customer Satisfaction
// // // // // //                           </span>
// // // // // //                           <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
// // // // // //                             <Star size={16} style={{ fill: '#f59e0b', color: '#f59e0b' }} />
// // // // // //                             <span style={{
// // // // // //                               fontSize: '1.125rem',
// // // // // //                               fontWeight: '700',
// // // // // //                               color: '#1e293b'
// // // // // //                             }}>
// // // // // //                               {selectedStore.kpis.customerSatisfaction}/5
// // // // // //                             </span>
// // // // // //                           </div>
// // // // // //                         </div>
// // // // // //                       </div>
// // // // // //                       <div style={{
// // // // // //                         padding: '1rem',
// // // // // //                         background: '#fef3c7',
// // // // // //                         borderRadius: '8px',
// // // // // //                         border: '1px solid #fbbf24'
// // // // // //                       }}>
// // // // // //                         <div style={{
// // // // // //                           fontSize: '0.75rem',
// // // // // //                           fontWeight: '600',
// // // // // //                           color: '#92400e',
// // // // // //                           marginBottom: '0.25rem'
// // // // // //                         }}>
// // // // // //                           Stock Replenishment
// // // // // //                         </div>
// // // // // //                         <div style={{
// // // // // //                           fontSize: '0.875rem',
// // // // // //                           fontWeight: '500',
// // // // // //                           color: '#78350f'
// // // // // //                         }}>
// // // // // //                           {selectedStore.kpis.stockReplenishment}
// // // // // //                         </div>
// // // // // //                       </div>
// // // // // //                     </div>
// // // // // //                   </div>
// // // // // //                 </div>
// // // // // //               </div>
// // // // // //             ) : (
// // // // // //               <div style={{
// // // // // //                 display: 'flex',
// // // // // //                 alignItems: 'center',
// // // // // //                 justifyContent: 'center',
// // // // // //                 height: '100%',
// // // // // //                 color: '#64748b',
// // // // // //                 fontSize: '1.125rem'
// // // // // //               }}>
// // // // // //                 Select a store to view its KPI dashboard
// // // // // //               </div>
// // // // // //             )
// // // // // //           )}
// // // // // //         </main>
// // // // // //       </div>
// // // // // //     </div>
// // // // // //   );
// // // // // // };

// // // // // // export default App;

// // // // // import React, { useState, useEffect } from 'react';
// // // // // import { MapPin, Navigation, TrendingUp, Users, DollarSign, Package, Star, Clock, Phone, Calendar, ArrowUp, ArrowDown, ArrowLeft, ArrowRight } from 'lucide-react';

// // // // // const API_BASE_URL = 'http://localhost:3001/api';
// // // // // const GOOGLE_MAPS_API_KEY = 'AIzaSyBiXsMRxc7fLffJBQTzDhaTTBSxHux-Ygk';

// // // // // const App = () => {
// // // // //   const [stores, setStores] = useState([]);
// // // // //   const [nearbyStores, setNearbyStores] = useState([]);
// // // // //   const [selectedStore, setSelectedStore] = useState(null);
// // // // //   const [userLocation, setUserLocation] = useState(null);
// // // // //   const [map, setMap] = useState(null);
// // // // //   const [markers, setMarkers] = useState([]);
// // // // //   const [loading, setLoading] = useState(true);
// // // // //   const [viewMode, setViewMode] = useState('map');
// // // // //   const [locationError, setLocationError] = useState(null);
// // // // //   const [watchId, setWatchId] = useState(null);
// // // // //   const [userMarker, setUserMarker] = useState(null);
// // // // //   const [simulationMode, setSimulationMode] = useState(false);

// // // // //   useEffect(() => {
// // // // //     const script = document.createElement('script');
// // // // //     script.src = `https://maps.googleapis.com/maps/api/js?key=${GOOGLE_MAPS_API_KEY}`;
// // // // //     script.async = true;
// // // // //     script.onload = () => {
// // // // //       initMap();
// // // // //     };
// // // // //     document.head.appendChild(script);

// // // // //     return () => {
// // // // //       if (document.head.contains(script)) {
// // // // //         document.head.removeChild(script);
// // // // //       }
// // // // //       if (watchId !== null) {
// // // // //         navigator.geolocation.clearWatch(watchId);
// // // // //       }
// // // // //     };
// // // // //   }, []);

// // // // //   useEffect(() => {
// // // // //     if (userLocation && map && userMarker) {
// // // // //       map.setCenter(userLocation);
// // // // //       userMarker.setPosition(userLocation);
// // // // //       if (stores.length > 0) {
// // // // //         checkNearbyStores(userLocation);
// // // // //         updateNearbyStoresList(userLocation);
// // // // //       }
// // // // //     }
// // // // //   }, [userLocation, map, userMarker, stores]);

// // // // //   const initMap = () => {
// // // // //     console.log('Initializing map and requesting location...');
// // // // //     setLoading(true);

// // // // //     if (!navigator.geolocation) {
// // // // //       console.error('Geolocation is not supported by your browser');
// // // // //       setLocationError('Geolocation is not supported by your browser. Please use a modern browser with GPS support.');
// // // // //       setLoading(false);
// // // // //       return;
// // // // //     }

// // // // //     navigator.geolocation.getCurrentPosition(
// // // // //       (position) => {
// // // // //         console.log('Initial location obtained:', position.coords);
// // // // //         const userPos = {
// // // // //           lat: position.coords.latitude,
// // // // //           lng: position.coords.longitude
// // // // //         };
// // // // //         setUserLocation(userPos);
// // // // //         setLocationError(null);

// // // // //         const mapInstance = new window.google.maps.Map(document.getElementById('map'), {
// // // // //           center: userPos,
// // // // //           zoom: 15,
// // // // //           styles: [
// // // // //             {
// // // // //               featureType: 'poi',
// // // // //               elementType: 'labels',
// // // // //               stylers: [{ visibility: 'off' }]
// // // // //             }
// // // // //           ]
// // // // //         });

// // // // //         const marker = new window.google.maps.Marker({
// // // // //           position: userPos,
// // // // //           map: mapInstance,
// // // // //           icon: {
// // // // //             path: window.google.maps.SymbolPath.CIRCLE,
// // // // //             scale: 12,
// // // // //             fillColor: '#4285F4',
// // // // //             fillOpacity: 1,
// // // // //             strokeColor: '#ffffff',
// // // // //             strokeWeight: 4
// // // // //           },
// // // // //           title: 'Your Location',
// // // // //           zIndex: 1000
// // // // //         });
// // // // //         setUserMarker(marker);

// // // // //         setMap(mapInstance);
// // // // //         fetchStoresAndDisplay(mapInstance, userPos);

// // // // //         if (!simulationMode) {
// // // // //           startLocationTracking(mapInstance, marker);
// // // // //         }
// // // // //       },
// // // // //       (error) => {
// // // // //         console.error('Geolocation error:', error.code, error.message);
// // // // //         let errorMsg = '';
// // // // //         switch(error.code) {
// // // // //           case error.PERMISSION_DENIED:
// // // // //             errorMsg = '❌ Location permission denied. Please enable location access in your browser settings and reload the page.';
// // // // //             break;
// // // // //           case error.POSITION_UNAVAILABLE:
// // // // //             errorMsg = '❌ Location information is unavailable. Please check your device GPS settings.';
// // // // //             break;
// // // // //           case error.TIMEOUT:
// // // // //             errorMsg = '❌ Location request timed out. Please check your internet connection.';
// // // // //             break;
// // // // //           default:
// // // // //             errorMsg = '❌ An unknown error occurred while getting your location.';
// // // // //         }
// // // // //         setLocationError(errorMsg);
// // // // //         setLoading(false);
// // // // //       },
// // // // //       {
// // // // //         enableHighAccuracy: true,
// // // // //         timeout: 15000,
// // // // //         maximumAge: 0
// // // // //       }
// // // // //     );
// // // // //   };

// // // // //   const startLocationTracking = (mapInstance, marker) => {
// // // // //     console.log('Starting real-time GPS tracking...');
    
// // // // //     const id = navigator.geolocation.watchPosition(
// // // // //       (position) => {
// // // // //         const newPos = {
// // // // //           lat: position.coords.latitude,
// // // // //           lng: position.coords.longitude
// // // // //         };
        
// // // // //         console.log('Location updated:', newPos);
// // // // //         setUserLocation(newPos);
// // // // //         marker.setPosition(newPos);
// // // // //         checkNearbyStores(newPos);
// // // // //       },
// // // // //       (error) => {
// // // // //         console.error('Tracking error:', error.message);
// // // // //       },
// // // // //       {
// // // // //         enableHighAccuracy: true,
// // // // //         timeout: 10000,
// // // // //         maximumAge: 0
// // // // //       }
// // // // //     );
    
// // // // //     setWatchId(id);
// // // // //   };

// // // // //   const moveLocation = (direction) => {
// // // // //     if (!userLocation) return;

// // // // //     const step = 0.0001;
// // // // //     let newLat = userLocation.lat;
// // // // //     let newLng = userLocation.lng;

// // // // //     switch(direction) {
// // // // //       case 'up':
// // // // //         newLat += step;
// // // // //         break;
// // // // //       case 'down':
// // // // //         newLat -= step;
// // // // //         break;
// // // // //       case 'left':
// // // // //         newLng -= step;
// // // // //         break;
// // // // //       case 'right':
// // // // //         newLng += step;
// // // // //         break;
// // // // //     }

// // // // //     const newPos = { lat: newLat, lng: newLng };
// // // // //     console.log('Simulated location:', newPos);
// // // // //     setUserLocation(newPos);
    
// // // // //     if (userMarker) {
// // // // //       userMarker.setPosition(newPos);
// // // // //     }
// // // // //     if (map) {
// // // // //       map.setCenter(newPos);
// // // // //     }
    
// // // // //     checkNearbyStores(newPos);
// // // // //   };

// // // // //   const checkNearbyStores = (currentPos) => {
// // // // //     if (stores.length === 0) return;
    
// // // // //     stores.forEach(store => {
// // // // //       const distance = calculateDistance(
// // // // //         currentPos.lat,
// // // // //         currentPos.lng,
// // // // //         store.latitude,
// // // // //         store.longitude
// // // // //       );
      
// // // // //       console.log(`Distance to ${store.name}: ${(distance * 1000).toFixed(0)} meters`);
      
// // // // //       if (distance < 0.1 && (!selectedStore || selectedStore.id !== store.id)) {
// // // // //         console.log(`🎯 You are near ${store.name}! Auto-opening dashboard...`);
// // // // //         handleStoreSelect(store);
// // // // //         recordVisit(store.id);
// // // // //       }
// // // // //     });
// // // // //   };

// // // // //   const updateNearbyStoresList = async (userPos) => {
// // // // //     try {
// // // // //       const nearbyResponse = await fetch(
// // // // //         `${API_BASE_URL}/stores/nearby?lat=${userPos.lat}&lng=${userPos.lng}&radius=10`
// // // // //       );
// // // // //       const nearby = await nearbyResponse.json();
// // // // //       setNearbyStores(nearby);
// // // // //     } catch (error) {
// // // // //       console.error('Error updating nearby stores:', error);
// // // // //     }
// // // // //   };

// // // // //   const fetchStoresAndDisplay = async (mapInstance, userPos) => {
// // // // //     try {
// // // // //       const response = await fetch(`${API_BASE_URL}/stores`);
// // // // //       const allStores = await response.json();
// // // // //       setStores(allStores);

// // // // //       const nearbyResponse = await fetch(
// // // // //         `${API_BASE_URL}/stores/nearby?lat=${userPos.lat}&lng=${userPos.lng}&radius=10`
// // // // //       );
// // // // //       const nearby = await nearbyResponse.json();
// // // // //       setNearbyStores(nearby);

// // // // //       displayStoreMarkers(mapInstance, allStores, userPos);
// // // // //       setLoading(false);
// // // // //     } catch (error) {
// // // // //       console.error('Error fetching stores:', error);
// // // // //       setLoading(false);
// // // // //     }
// // // // //   };

// // // // //   const displayStoreMarkers = (mapInstance, storesToDisplay) => {
// // // // //     markers.forEach(marker => marker.setMap(null));
// // // // //     const newMarkers = [];

// // // // //     storesToDisplay.forEach(store => {
// // // // //       const markerColor = store.status === 'open' ? '#10b981' : '#ef4444';
// // // // //       const svgMarker = `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32">
// // // // //         <circle cx="16" cy="16" r="14" fill="${markerColor}" stroke="white" stroke-width="2"/>
// // // // //         <text x="16" y="21" font-size="16" text-anchor="middle" fill="white" font-weight="bold">M</text>
// // // // //       </svg>`;

// // // // //       const marker = new window.google.maps.Marker({
// // // // //         position: { lat: store.latitude, lng: store.longitude },
// // // // //         map: mapInstance,
// // // // //         title: store.name,
// // // // //         icon: {
// // // // //           url: 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svgMarker),
// // // // //           scaledSize: new window.google.maps.Size(32, 32)
// // // // //         }
// // // // //       });

// // // // //       marker.addListener('click', () => {
// // // // //         handleStoreSelect(store);
// // // // //       });

// // // // //       newMarkers.push(marker);
// // // // //     });

// // // // //     setMarkers(newMarkers);
// // // // //   };

// // // // //   const handleStoreSelect = (store) => {
// // // // //     setSelectedStore(store);
// // // // //     setViewMode('dashboard');
// // // // //   };

// // // // //   const calculateDistance = (lat1, lon1, lat2, lon2) => {
// // // // //     const R = 6371;
// // // // //     const dLat = (lat2 - lat1) * Math.PI / 180;
// // // // //     const dLon = (lon2 - lon1) * Math.PI / 180;
// // // // //     const a = 
// // // // //       Math.sin(dLat/2) * Math.sin(dLat/2) +
// // // // //       Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
// // // // //       Math.sin(dLon/2) * Math.sin(dLon/2);
// // // // //     const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
// // // // //     return R * c;
// // // // //   };

// // // // //   const recordVisit = async (storeId) => {
// // // // //     try {
// // // // //       await fetch(`${API_BASE_URL}/stores/${storeId}/visit`, {
// // // // //         method: 'POST'
// // // // //       });
// // // // //       console.log(`✅ Visit recorded for store ${storeId}`);
// // // // //     } catch (error) {
// // // // //       console.error('Error recording visit:', error);
// // // // //     }
// // // // //   };

// // // // //   const formatCurrency = (amount) => {
// // // // //     return new Intl.NumberFormat('en-IN', {
// // // // //       style: 'currency',
// // // // //       currency: 'INR',
// // // // //       maximumFractionDigits: 0
// // // // //     }).format(amount);
// // // // //   };

// // // // //   const toggleSimulationMode = () => {
// // // // //     const newMode = !simulationMode;
// // // // //     setSimulationMode(newMode);
    
// // // // //     if (newMode && watchId !== null) {
// // // // //       navigator.geolocation.clearWatch(watchId);
// // // // //       setWatchId(null);
// // // // //       console.log('🎮 Simulation mode enabled');
// // // // //     } else if (!newMode && userMarker && map) {
// // // // //       startLocationTracking(map, userMarker);
// // // // //       console.log('📍 GPS tracking resumed');
// // // // //     }
// // // // //   };

// // // // //   return (
// // // // //     <div style={{ 
// // // // //       fontFamily: 'system-ui, -apple-system, sans-serif',
// // // // //       height: '100vh',
// // // // //       display: 'flex',
// // // // //       flexDirection: 'column',
// // // // //       background: '#f8fafc'
// // // // //     }}>
// // // // //       <header style={{
// // // // //         background: 'linear-gradient(135deg, #0066cc 0%, #004d99 100%)',
// // // // //         color: 'white',
// // // // //         padding: '1rem 2rem',
// // // // //         boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
// // // // //       }}>
// // // // //         <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
// // // // //           <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
// // // // //             <div style={{
// // // // //               width: '48px',
// // // // //               height: '48px',
// // // // //               background: 'white',
// // // // //               borderRadius: '12px',
// // // // //               display: 'flex',
// // // // //               alignItems: 'center',
// // // // //               justifyContent: 'center',
// // // // //               fontSize: '24px',
// // // // //               fontWeight: 'bold',
// // // // //               color: '#0066cc'
// // // // //             }}>
// // // // //               MD
// // // // //             </div>
// // // // //             <div>
// // // // //               <h1 style={{ margin: 0, fontSize: '1.5rem', fontWeight: '600' }}>
// // // // //                 Mother Dairy Store Locator
// // // // //               </h1>
// // // // //               <p style={{ margin: 0, fontSize: '0.875rem', opacity: 0.9 }}>
// // // // //                 Store Executive Dashboard
// // // // //               </p>
// // // // //             </div>
// // // // //           </div>
          
// // // // //           <button
// // // // //             onClick={toggleSimulationMode}
// // // // //             style={{
// // // // //               padding: '0.75rem 1.5rem',
// // // // //               background: simulationMode ? '#10b981' : 'rgba(255,255,255,0.2)',
// // // // //               color: 'white',
// // // // //               border: '2px solid white',
// // // // //               borderRadius: '8px',
// // // // //               cursor: 'pointer',
// // // // //               fontWeight: '600',
// // // // //               fontSize: '0.875rem'
// // // // //             }}
// // // // //           >
// // // // //             {simulationMode ? '🎮 Simulation ON' : '📍 GPS Mode'}
// // // // //           </button>
// // // // //         </div>
// // // // //       </header>

// // // // //       {locationError && (
// // // // //         <div style={{
// // // // //           background: '#fee2e2',
// // // // //           color: '#991b1b',
// // // // //           padding: '1rem 2rem',
// // // // //           textAlign: 'center',
// // // // //           fontSize: '0.875rem',
// // // // //           fontWeight: '500',
// // // // //           borderBottom: '2px solid #ef4444'
// // // // //         }}>
// // // // //           {locationError}
// // // // //         </div>
// // // // //       )}

// // // // //       {userLocation && !locationError && (
// // // // //         <div style={{
// // // // //           background: simulationMode ? '#fef3c7' : '#dcfce7',
// // // // //           color: simulationMode ? '#92400e' : '#166534',
// // // // //           padding: '0.75rem 2rem',
// // // // //           textAlign: 'center',
// // // // //           fontSize: '0.875rem',
// // // // //           fontWeight: '500',
// // // // //           borderBottom: simulationMode ? '2px solid #f59e0b' : '2px solid #10b981'
// // // // //         }}>
// // // // //           {simulationMode ? '🎮 Simulation Mode - Use arrow controls' : '🟢 Real-time GPS tracking active'}
// // // // //         </div>
// // // // //       )}

// // // // //       {simulationMode && userLocation && (
// // // // //         <div style={{
// // // // //           position: 'fixed',
// // // // //           bottom: '2rem',
// // // // //           right: '2rem',
// // // // //           zIndex: 1000,
// // // // //           background: 'white',
// // // // //           borderRadius: '16px',
// // // // //           padding: '1.5rem',
// // // // //           boxShadow: '0 8px 24px rgba(0,0,0,0.15)',
// // // // //           border: '2px solid #0066cc'
// // // // //         }}>
// // // // //           <div style={{ 
// // // // //             textAlign: 'center', 
// // // // //             marginBottom: '1rem',
// // // // //             fontWeight: '600',
// // // // //             color: '#1e293b',
// // // // //             fontSize: '0.875rem'
// // // // //           }}>
// // // // //             Movement Controls
// // // // //           </div>
// // // // //           <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.5rem' }}>
// // // // //             <div></div>
// // // // //             <button
// // // // //               onClick={() => moveLocation('up')}
// // // // //               style={{
// // // // //                 padding: '1rem',
// // // // //                 background: '#0066cc',
// // // // //                 color: 'white',
// // // // //                 border: 'none',
// // // // //                 borderRadius: '8px',
// // // // //                 cursor: 'pointer',
// // // // //                 display: 'flex',
// // // // //                 alignItems: 'center',
// // // // //                 justifyContent: 'center'
// // // // //               }}
// // // // //             >
// // // // //               <ArrowUp size={24} />
// // // // //             </button>
// // // // //             <div></div>
            
// // // // //             <button
// // // // //               onClick={() => moveLocation('left')}
// // // // //               style={{
// // // // //                 padding: '1rem',
// // // // //                 background: '#0066cc',
// // // // //                 color: 'white',
// // // // //                 border: 'none',
// // // // //                 borderRadius: '8px',
// // // // //                 cursor: 'pointer',
// // // // //                 display: 'flex',
// // // // //                 alignItems: 'center',
// // // // //                 justifyContent: 'center'
// // // // //               }}
// // // // //             >
// // // // //               <ArrowLeft size={24} />
// // // // //             </button>
// // // // //             <div style={{
// // // // //               padding: '1rem',
// // // // //               background: '#f1f5f9',
// // // // //               borderRadius: '8px',
// // // // //               display: 'flex',
// // // // //               alignItems: 'center',
// // // // //               justifyContent: 'center',
// // // // //               fontSize: '0.75rem',
// // // // //               color: '#64748b',
// // // // //               fontWeight: '500'
// // // // //             }}>
// // // // //               10m
// // // // //             </div>
// // // // //             <button
// // // // //               onClick={() => moveLocation('right')}
// // // // //               style={{
// // // // //                 padding: '1rem',
// // // // //                 background: '#0066cc',
// // // // //                 color: 'white',
// // // // //                 border: 'none',
// // // // //                 borderRadius: '8px',
// // // // //                 cursor: 'pointer',
// // // // //                 display: 'flex',
// // // // //                 alignItems: 'center',
// // // // //                 justifyContent: 'center'
// // // // //               }}
// // // // //             >
// // // // //               <ArrowRight size={24} />
// // // // //             </button>
            
// // // // //             <div></div>
// // // // //             <button
// // // // //               onClick={() => moveLocation('down')}
// // // // //               style={{
// // // // //                 padding: '1rem',
// // // // //                 background: '#0066cc',
// // // // //                 color: 'white',
// // // // //                 border: 'none',
// // // // //                 borderRadius: '8px',
// // // // //                 cursor: 'pointer',
// // // // //                 display: 'flex',
// // // // //                 alignItems: 'center',
// // // // //                 justifyContent: 'center'
// // // // //               }}
// // // // //             >
// // // // //               <ArrowDown size={24} />
// // // // //             </button>
// // // // //             <div></div>
// // // // //           </div>
// // // // //         </div>
// // // // //       )}

// // // // //       <div style={{ display: 'flex', flex: 1, overflow: 'hidden' }}>
// // // // //         <aside style={{
// // // // //           width: '320px',
// // // // //           background: 'white',
// // // // //           borderRight: '1px solid #e2e8f0',
// // // // //           overflowY: 'auto',
// // // // //           display: 'flex',
// // // // //           flexDirection: 'column'
// // // // //         }}>
// // // // //           <div style={{ padding: '1.5rem' }}>
// // // // //             <div style={{
// // // // //               display: 'flex',
// // // // //               gap: '0.5rem',
// // // // //               marginBottom: '1.5rem'
// // // // //             }}>
// // // // //               <button
// // // // //                 onClick={() => setViewMode('map')}
// // // // //                 style={{
// // // // //                   flex: 1,
// // // // //                   padding: '0.75rem',
// // // // //                   background: viewMode === 'map' ? '#0066cc' : '#f1f5f9',
// // // // //                   color: viewMode === 'map' ? 'white' : '#475569',
// // // // //                   border: 'none',
// // // // //                   borderRadius: '8px',
// // // // //                   cursor: 'pointer',
// // // // //                   fontWeight: '500',
// // // // //                   fontSize: '0.875rem'
// // // // //                 }}
// // // // //               >
// // // // //                 <MapPin size={16} style={{ marginRight: '0.5rem', verticalAlign: 'middle' }} />
// // // // //                 Map
// // // // //               </button>
// // // // //               <button
// // // // //                 onClick={() => selectedStore && setViewMode('dashboard')}
// // // // //                 disabled={!selectedStore}
// // // // //                 style={{
// // // // //                   flex: 1,
// // // // //                   padding: '0.75rem',
// // // // //                   background: viewMode === 'dashboard' ? '#0066cc' : '#f1f5f9',
// // // // //                   color: viewMode === 'dashboard' ? 'white' : '#475569',
// // // // //                   border: 'none',
// // // // //                   borderRadius: '8px',
// // // // //                   cursor: selectedStore ? 'pointer' : 'not-allowed',
// // // // //                   fontWeight: '500',
// // // // //                   fontSize: '0.875rem',
// // // // //                   opacity: selectedStore ? 1 : 0.5
// // // // //                 }}
// // // // //               >
// // // // //                 <TrendingUp size={16} style={{ marginRight: '0.5rem', verticalAlign: 'middle' }} />
// // // // //                 KPIs
// // // // //               </button>
// // // // //             </div>

// // // // //             <h3 style={{
// // // // //               margin: '0 0 1rem 0',
// // // // //               fontSize: '1rem',
// // // // //               fontWeight: '600',
// // // // //               color: '#1e293b',
// // // // //               display: 'flex',
// // // // //               alignItems: 'center',
// // // // //               gap: '0.5rem'
// // // // //             }}>
// // // // //               <Navigation size={18} />
// // // // //               Nearby ({nearbyStores.length})
// // // // //             </h3>
// // // // //           </div>

// // // // //           <div style={{ flex: 1, overflowY: 'auto' }}>
// // // // //             {loading ? (
// // // // //               <div style={{ padding: '2rem', textAlign: 'center', color: '#64748b' }}>
// // // // //                 Loading...
// // // // //               </div>
// // // // //             ) : nearbyStores.length === 0 ? (
// // // // //               <div style={{ padding: '2rem', textAlign: 'center', color: '#64748b' }}>
// // // // //                 No stores nearby
// // // // //               </div>
// // // // //             ) : (
// // // // //               nearbyStores.map(store => (
// // // // //                 <div
// // // // //                   key={store.id}
// // // // //                   onClick={() => handleStoreSelect(store)}
// // // // //                   style={{
// // // // //                     padding: '1rem 1.5rem',
// // // // //                     borderBottom: '1px solid #f1f5f9',
// // // // //                     cursor: 'pointer',
// // // // //                     background: selectedStore?.id === store.id ? '#eff6ff' : 'transparent'
// // // // //                   }}
// // // // //                 >
// // // // //                   <div style={{
// // // // //                     display: 'flex',
// // // // //                     justifyContent: 'space-between',
// // // // //                     alignItems: 'flex-start',
// // // // //                     marginBottom: '0.5rem'
// // // // //                   }}>
// // // // //                     <h4 style={{
// // // // //                       margin: 0,
// // // // //                       fontSize: '0.9rem',
// // // // //                       fontWeight: '600',
// // // // //                       color: '#1e293b'
// // // // //                     }}>
// // // // //                       {store.name}
// // // // //                     </h4>
// // // // //                     <span style={{
// // // // //                       padding: '0.25rem 0.75rem',
// // // // //                       borderRadius: '12px',
// // // // //                       fontSize: '0.75rem',
// // // // //                       fontWeight: '500',
// // // // //                       background: store.status === 'open' ? '#dcfce7' : '#fee2e2',
// // // // //                       color: store.status === 'open' ? '#166534' : '#991b1b'
// // // // //                     }}>
// // // // //                       {store.status === 'open' ? 'Open' : 'Closed'}
// // // // //                     </span>
// // // // //                   </div>
// // // // //                   <p style={{
// // // // //                     margin: '0 0 0.5rem 0',
// // // // //                     fontSize: '0.8rem',
// // // // //                     color: '#64748b'
// // // // //                   }}>
// // // // //                     {store.address}
// // // // //                   </p>
// // // // //                   <div style={{
// // // // //                     display: 'flex',
// // // // //                     justifyContent: 'space-between'
// // // // //                   }}>
// // // // //                     <span style={{
// // // // //                       fontSize: '0.8rem',
// // // // //                       color: '#0066cc',
// // // // //                       fontWeight: '500'
// // // // //                     }}>
// // // // //                       {store.distance.toFixed(1)} km
// // // // //                     </span>
// // // // //                     <span style={{
// // // // //                       fontSize: '0.75rem',
// // // // //                       color: '#64748b'
// // // // //                     }}>
// // // // //                       {store.openingTime} - {store.closingTime}
// // // // //                     </span>
// // // // //                   </div>
// // // // //                 </div>
// // // // //               ))
// // // // //             )}
// // // // //           </div>
// // // // //         </aside>

// // // // //         <main style={{ flex: 1, position: 'relative', overflow: 'hidden' }}>
// // // // //           <div 
// // // // //             id="map" 
// // // // //             style={{ 
// // // // //               width: '100%', 
// // // // //               height: '100%', 
// // // // //               display: viewMode === 'map' ? 'block' : 'none' 
// // // // //             }}
// // // // //           ></div>

// // // // //           {viewMode === 'dashboard' && selectedStore && (
// // // // //             <div style={{
// // // // //               height: '100%',
// // // // //               overflowY: 'auto',
// // // // //               padding: '2rem',
// // // // //               background: '#f8fafc'
// // // // //             }}>
// // // // //               <div style={{
// // // // //                 background: 'white',
// // // // //                 borderRadius: '12px',
// // // // //                 padding: '2rem',
// // // // //                 marginBottom: '1.5rem',
// // // // //                 boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
// // // // //               }}>
// // // // //                 <h2 style={{
// // // // //                   margin: '0 0 0.5rem 0',
// // // // //                   fontSize: '1.75rem',
// // // // //                   fontWeight: '600',
// // // // //                   color: '#1e293b'
// // // // //                 }}>
// // // // //                   {selectedStore.name}
// // // // //                 </h2>
// // // // //                 <p style={{
// // // // //                   margin: 0,
// // // // //                   color: '#64748b'
// // // // //                 }}>
// // // // //                   {selectedStore.address}
// // // // //                 </p>
// // // // //               </div>

// // // // //               <div style={{
// // // // //                 display: 'grid',
// // // // //                 gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
// // // // //                 gap: '1.5rem'
// // // // //               }}>
// // // // //                 <div style={{
// // // // //                   background: 'linear-gradient(135deg, #0066cc 0%, #004d99 100%)',
// // // // //                   color: 'white',
// // // // //                   padding: '1.5rem',
// // // // //                   borderRadius: '12px'
// // // // //                 }}>
// // // // //                   <div style={{ fontSize: '0.875rem', opacity: 0.9, marginBottom: '0.5rem' }}>Daily Sales</div>
// // // // //                   <div style={{ fontSize: '2rem', fontWeight: '700' }}>
// // // // //                     {formatCurrency(selectedStore.kpis.dailySales)}
// // // // //                   </div>
// // // // //                 </div>

// // // // //                 <div style={{
// // // // //                   background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
// // // // //                   color: 'white',
// // // // //                   padding: '1.5rem',
// // // // //                   borderRadius: '12px'
// // // // //                 }}>
// // // // //                   <div style={{ fontSize: '0.875rem', opacity: 0.9, marginBottom: '0.5rem' }}>Monthly Sales</div>
// // // // //                   <div style={{ fontSize: '2rem', fontWeight: '700' }}>
// // // // //                     {formatCurrency(selectedStore.kpis.monthlySales)}
// // // // //                   </div>
// // // // //                 </div>

// // // // //                 <div style={{
// // // // //                   background: 'linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)',
// // // // //                   color: 'white',
// // // // //                   padding: '1.5rem',
// // // // //                   borderRadius: '12px'
// // // // //                 }}>
// // // // //                   <div style={{ fontSize: '0.875rem', opacity: 0.9, marginBottom: '0.5rem' }}>Footfall</div>
// // // // //                   <div style={{ fontSize: '2rem', fontWeight: '700' }}>
// // // // //                     {selectedStore.kpis.footfall}
// // // // //                   </div>
// // // // //                 </div>

// // // // //                 <div style={{
// // // // //                   background: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
// // // // //                   color: 'white',
// // // // //                   padding: '1.5rem',
// // // // //                   borderRadius: '12px'
// // // // //                 }}>
// // // // //                   <div style={{ fontSize: '0.875rem', opacity: 0.9, marginBottom: '0.5rem' }}>Avg Ticket</div>
// // // // //                   <div style={{ fontSize: '2rem', fontWeight: '700' }}>
// // // // //                     {formatCurrency(selectedStore.kpis.averageTicketSize)}
// // // // //                   </div>
// // // // //                 </div>
// // // // //               </div>
// // // // //             </div>
// // // // //           )}
// // // // //         </main>
// // // // //       </div>
// // // // //     </div>
// // // // //   );
// // // // // };

// // // // // export default App;
// // // // import React, { useState, useEffect } from 'react';
// // // // import { MapPin, Navigation, TrendingUp, Users, DollarSign, Package, Star, Clock, Phone, Calendar, ArrowUp, ArrowDown, ArrowLeft, ArrowRight } from 'lucide-react';

// // // // const API_BASE_URL = 'http://localhost:3001/api';
// // // // const GOOGLE_MAPS_API_KEY = 'AIzaSyBiXsMRxc7fLffJBQTzDhaTTBSxHux-Ygk';

// // // // const App = () => {
// // // //   const [stores, setStores] = useState([]);
// // // //   const [nearbyStores, setNearbyStores] = useState([]);
// // // //   const [selectedStore, setSelectedStore] = useState(null);
// // // //   const [userLocation, setUserLocation] = useState(null);
// // // //   const [map, setMap] = useState(null);
// // // //   const [markers, setMarkers] = useState([]);
// // // //   const [loading, setLoading] = useState(true);
// // // //   const [viewMode, setViewMode] = useState('map');
// // // //   const [locationError, setLocationError] = useState(null);
// // // //   const [watchId, setWatchId] = useState(null);
// // // //   const [userMarker, setUserMarker] = useState(null);
// // // //   const [simulationMode, setSimulationMode] = useState(false);

// // // //   useEffect(() => {
// // // //     const script = document.createElement('script');
// // // //     script.src = `https://maps.googleapis.com/maps/api/js?key=${GOOGLE_MAPS_API_KEY}`;
// // // //     script.async = true;
// // // //     script.onload = () => {
// // // //       initMap();
// // // //     };
// // // //     document.head.appendChild(script);

// // // //     return () => {
// // // //       if (document.head.contains(script)) {
// // // //         document.head.removeChild(script);
// // // //       }
// // // //       if (watchId !== null) {
// // // //         navigator.geolocation.clearWatch(watchId);
// // // //       }
// // // //     };
// // // //   }, []);

// // // //   useEffect(() => {
// // // //     if (userLocation && map && userMarker && stores.length > 0) {
// // // //       if (!simulationMode) {
// // // //         map.setCenter(userLocation);
// // // //       }
// // // //       updateNearbyStoresList(userLocation);
// // // //     }
// // // //   }, [userLocation, stores.length]);

// // // //   const initMap = () => {
// // // //     console.log('Initializing map and requesting location...');
// // // //     setLoading(true);

// // // //     if (!navigator.geolocation) {
// // // //       console.error('Geolocation is not supported by your browser');
// // // //       setLocationError('Geolocation is not supported by your browser. Please use a modern browser with GPS support.');
// // // //       setLoading(false);
// // // //       return;
// // // //     }

// // // //     navigator.geolocation.getCurrentPosition(
// // // //       (position) => {
// // // //         console.log('Initial location obtained:', position.coords);
// // // //         const userPos = {
// // // //           lat: position.coords.latitude,
// // // //           lng: position.coords.longitude
// // // //         };
// // // //         setUserLocation(userPos);
// // // //         setLocationError(null);

// // // //         const mapInstance = new window.google.maps.Map(document.getElementById('map'), {
// // // //           center: userPos,
// // // //           zoom: 15,
// // // //           styles: [
// // // //             {
// // // //               featureType: 'poi',
// // // //               elementType: 'labels',
// // // //               stylers: [{ visibility: 'off' }]
// // // //             }
// // // //           ]
// // // //         });

// // // //         const marker = new window.google.maps.Marker({
// // // //           position: userPos,
// // // //           map: mapInstance,
// // // //           icon: {
// // // //             path: window.google.maps.SymbolPath.CIRCLE,
// // // //             scale: 12,
// // // //             fillColor: '#4285F4',
// // // //             fillOpacity: 1,
// // // //             strokeColor: '#ffffff',
// // // //             strokeWeight: 4
// // // //           },
// // // //           title: 'Your Location',
// // // //           zIndex: 1000
// // // //         });
// // // //         setUserMarker(marker);

// // // //         setMap(mapInstance);
// // // //         fetchStoresAndDisplay(mapInstance, userPos);

// // // //         if (!simulationMode) {
// // // //           startLocationTracking(mapInstance, marker);
// // // //         }
// // // //       },
// // // //       (error) => {
// // // //         console.error('Geolocation error:', error.code, error.message);
// // // //         let errorMsg = '';
// // // //         switch(error.code) {
// // // //           case error.PERMISSION_DENIED:
// // // //             errorMsg = '❌ Location permission denied. Please enable location access in your browser settings and reload the page.';
// // // //             break;
// // // //           case error.POSITION_UNAVAILABLE:
// // // //             errorMsg = '❌ Location information is unavailable. Please check your device GPS settings.';
// // // //             break;
// // // //           case error.TIMEOUT:
// // // //             errorMsg = '❌ Location request timed out. Please check your internet connection.';
// // // //             break;
// // // //           default:
// // // //             errorMsg = '❌ An unknown error occurred while getting your location.';
// // // //         }
// // // //         setLocationError(errorMsg);
// // // //         setLoading(false);
// // // //       },
// // // //       {
// // // //         enableHighAccuracy: true,
// // // //         timeout: 15000,
// // // //         maximumAge: 0
// // // //       }
// // // //     );
// // // //   };

// // // //   const startLocationTracking = (mapInstance, marker) => {
// // // //     if (simulationMode) {
// // // //       console.log('Simulation mode active - GPS tracking disabled');
// // // //       return;
// // // //     }
    
// // // //     console.log('Starting real-time GPS tracking...');
    
// // // //     const id = navigator.geolocation.watchPosition(
// // // //       (position) => {
// // // //         if (simulationMode) return; // Don't update if in simulation mode
        
// // // //         const newPos = {
// // // //           lat: position.coords.latitude,
// // // //           lng: position.coords.longitude
// // // //         };
        
// // // //         console.log('GPS Location updated:', newPos);
// // // //         setUserLocation(newPos);
// // // //         marker.setPosition(newPos);
// // // //         mapInstance.setCenter(newPos);
// // // //         checkNearbyStores(newPos);
// // // //       },
// // // //       (error) => {
// // // //         console.error('Tracking error:', error.message);
// // // //       },
// // // //       {
// // // //         enableHighAccuracy: true,
// // // //         timeout: 10000,
// // // //         maximumAge: 0
// // // //       }
// // // //     );
    
// // // //     setWatchId(id);
// // // //   };

// // // //   const moveLocation = (direction) => {
// // // //     if (!userLocation) return;

// // // //     const step = 0.01;
// // // //     let newLat = userLocation.lat;
// // // //     let newLng = userLocation.lng;

// // // //     switch(direction) {
// // // //       case 'up':
// // // //         newLat += step;
// // // //         break;
// // // //       case 'down':
// // // //         newLat -= step;
// // // //         break;
// // // //       case 'left':
// // // //         newLng -= step;
// // // //         break;
// // // //       case 'right':
// // // //         newLng += step;
// // // //         break;
// // // //       default:
// // // //         return;
// // // //     }

// // // //     const newPos = { lat: newLat, lng: newLng };
// // // //     console.log('Simulated location:', newPos);
// // // //     setUserLocation(newPos);
    
// // // //     if (userMarker) {
// // // //       userMarker.setPosition(newPos);
// // // //     }
// // // //     if (map) {
// // // //       map.panTo(newPos);
// // // //     }
    
// // // //     // Check distances immediately
// // // //     if (stores.length > 0) {
// // // //       stores.forEach(store => {
// // // //         const distance = calculateDistance(
// // // //           newPos.lat,
// // // //           newPos.lng,
// // // //           store.latitude,
// // // //           store.longitude
// // // //         );
        
// // // //         const distanceInMeters = (distance * 1000).toFixed(0);
// // // //         console.log(`Distance to ${store.name}: ${distanceInMeters} meters`);
        
// // // //         if (distance < 0.1 && (!selectedStore || selectedStore.id !== store.id)) {
// // // //           console.log(`🎯 AUTO-OPENING: You are within 100m of ${store.name}!`);
// // // //           handleStoreSelect(store);
// // // //           recordVisit(store.id);
// // // //         }
// // // //       });
// // // //     }
// // // //   };

// // // //   const checkNearbyStores = (currentPos) => {
// // // //     if (stores.length === 0) {
// // // //       console.log('No stores loaded yet');
// // // //       return;
// // // //     }
    
// // // //     stores.forEach(store => {
// // // //       const distance = calculateDistance(
// // // //         currentPos.lat,
// // // //         currentPos.lng,
// // // //         store.latitude,
// // // //         store.longitude
// // // //       );
      
// // // //       const distanceInMeters = (distance * 1000).toFixed(0);
      
// // // //       if (distance < 0.1) {
// // // //         console.log(`✅ WITHIN RANGE: ${store.name} - ${distanceInMeters}m away`);
// // // //         if (!selectedStore || selectedStore.id !== store.id) {
// // // //           console.log(`🎯 AUTO-OPENING DASHBOARD for ${store.name}`);
// // // //           handleStoreSelect(store);
// // // //           recordVisit(store.id);
// // // //         }
// // // //       }
// // // //     });
// // // //   };

// // // //   const updateNearbyStoresList = async (userPos) => {
// // // //     try {
// // // //       const nearbyResponse = await fetch(
// // // //         `${API_BASE_URL}/stores/nearby?lat=${userPos.lat}&lng=${userPos.lng}&radius=10`
// // // //       );
// // // //       const nearby = await nearbyResponse.json();
// // // //       setNearbyStores(nearby);
// // // //     } catch (error) {
// // // //       console.error('Error updating nearby stores:', error);
// // // //     }
// // // //   };

// // // //   const fetchStoresAndDisplay = async (mapInstance, userPos) => {
// // // //     try {
// // // //       const response = await fetch(`${API_BASE_URL}/stores`);
// // // //       const allStores = await response.json();
// // // //       setStores(allStores);

// // // //       const nearbyResponse = await fetch(
// // // //         `${API_BASE_URL}/stores/nearby?lat=${userPos.lat}&lng=${userPos.lng}&radius=10`
// // // //       );
// // // //       const nearby = await nearbyResponse.json();
// // // //       setNearbyStores(nearby);

// // // //       displayStoreMarkers(mapInstance, allStores, userPos);
// // // //       setLoading(false);
// // // //     } catch (error) {
// // // //       console.error('Error fetching stores:', error);
// // // //       setLoading(false);
// // // //     }
// // // //   };

// // // //   const displayStoreMarkers = (mapInstance, storesToDisplay) => {
// // // //     markers.forEach(marker => marker.setMap(null));
// // // //     const newMarkers = [];

// // // //     storesToDisplay.forEach(store => {
// // // //       const markerColor = store.status === 'open' ? '#10b981' : '#ef4444';
// // // //       const svgMarker = `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32">
// // // //         <circle cx="16" cy="16" r="14" fill="${markerColor}" stroke="white" stroke-width="2"/>
// // // //         <text x="16" y="21" font-size="16" text-anchor="middle" fill="white" font-weight="bold">M</text>
// // // //       </svg>`;

// // // //       const marker = new window.google.maps.Marker({
// // // //         position: { lat: store.latitude, lng: store.longitude },
// // // //         map: mapInstance,
// // // //         title: store.name,
// // // //         icon: {
// // // //           url: 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svgMarker),
// // // //           scaledSize: new window.google.maps.Size(32, 32)
// // // //         }
// // // //       });

// // // //       marker.addListener('click', () => {
// // // //         handleStoreSelect(store);
// // // //       });

// // // //       newMarkers.push(marker);
// // // //     });

// // // //     setMarkers(newMarkers);
// // // //   };

// // // //   const handleStoreSelect = (store) => {
// // // //     setSelectedStore(store);
// // // //     setViewMode('dashboard');
// // // //   };

// // // //   const calculateDistance = (lat1, lon1, lat2, lon2) => {
// // // //     const R = 6371;
// // // //     const dLat = (lat2 - lat1) * Math.PI / 180;
// // // //     const dLon = (lon2 - lon1) * Math.PI / 180;
// // // //     const a = 
// // // //       Math.sin(dLat/2) * Math.sin(dLat/2) +
// // // //       Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
// // // //       Math.sin(dLon/2) * Math.sin(dLon/2);
// // // //     const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
// // // //     return R * c;
// // // //   };

// // // //   const recordVisit = async (storeId) => {
// // // //     try {
// // // //       await fetch(`${API_BASE_URL}/stores/${storeId}/visit`, {
// // // //         method: 'POST'
// // // //       });
// // // //       console.log(`✅ Visit recorded for store ${storeId}`);
// // // //     } catch (error) {
// // // //       console.error('Error recording visit:', error);
// // // //     }
// // // //   };

// // // //   const formatCurrency = (amount) => {
// // // //     return new Intl.NumberFormat('en-IN', {
// // // //       style: 'currency',
// // // //       currency: 'INR',
// // // //       maximumFractionDigits: 0
// // // //     }).format(amount);
// // // //   };

// // // //   const toggleSimulationMode = () => {
// // // //     const newMode = !simulationMode;
// // // //     setSimulationMode(newMode);
    
// // // //     if (newMode && watchId !== null) {
// // // //       navigator.geolocation.clearWatch(watchId);
// // // //       setWatchId(null);
// // // //       console.log('🎮 Simulation mode enabled');
// // // //     } else if (!newMode && userMarker && map) {
// // // //       startLocationTracking(map, userMarker);
// // // //       console.log('📍 GPS tracking resumed');
// // // //     }
// // // //   };

// // // //   return (
// // // //     <div style={{ 
// // // //       fontFamily: 'system-ui, -apple-system, sans-serif',
// // // //       height: '100vh',
// // // //       display: 'flex',
// // // //       flexDirection: 'column',
// // // //       background: '#f8fafc'
// // // //     }}>
// // // //       <header style={{
// // // //         background: 'linear-gradient(135deg, #0066cc 0%, #004d99 100%)',
// // // //         color: 'white',
// // // //         padding: '1rem 2rem',
// // // //         boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
// // // //       }}>
// // // //         <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
// // // //           <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
// // // //             <div style={{
// // // //               width: '48px',
// // // //               height: '48px',
// // // //               background: 'white',
// // // //               borderRadius: '12px',
// // // //               display: 'flex',
// // // //               alignItems: 'center',
// // // //               justifyContent: 'center',
// // // //               fontSize: '24px',
// // // //               fontWeight: 'bold',
// // // //               color: '#0066cc'
// // // //             }}>
// // // //               MD
// // // //             </div>
// // // //             <div>
// // // //               <h1 style={{ margin: 0, fontSize: '1.5rem', fontWeight: '600' }}>
// // // //                 Mother Dairy Store Locator
// // // //               </h1>
// // // //               <p style={{ margin: 0, fontSize: '0.875rem', opacity: 0.9 }}>
// // // //                 Store Executive Dashboard
// // // //               </p>
// // // //             </div>
// // // //           </div>
          
// // // //           <button
// // // //             onClick={toggleSimulationMode}
// // // //             style={{
// // // //               padding: '0.75rem 1.5rem',
// // // //               background: simulationMode ? '#10b981' : 'rgba(255,255,255,0.2)',
// // // //               color: 'white',
// // // //               border: '2px solid white',
// // // //               borderRadius: '8px',
// // // //               cursor: 'pointer',
// // // //               fontWeight: '600',
// // // //               fontSize: '0.875rem'
// // // //             }}
// // // //           >
// // // //             {simulationMode ? '🎮 Simulation ON' : '📍 GPS Mode'}
// // // //           </button>
// // // //         </div>
// // // //       </header>

// // // //       {locationError && (
// // // //         <div style={{
// // // //           background: '#fee2e2',
// // // //           color: '#991b1b',
// // // //           padding: '1rem 2rem',
// // // //           textAlign: 'center',
// // // //           fontSize: '0.875rem',
// // // //           fontWeight: '500',
// // // //           borderBottom: '2px solid #ef4444'
// // // //         }}>
// // // //           {locationError}
// // // //         </div>
// // // //       )}

// // // //       {userLocation && !locationError && (
// // // //         <div style={{
// // // //           background: simulationMode ? '#fef3c7' : '#dcfce7',
// // // //           color: simulationMode ? '#92400e' : '#166534',
// // // //           padding: '0.75rem 2rem',
// // // //           textAlign: 'center',
// // // //           fontSize: '0.875rem',
// // // //           fontWeight: '500',
// // // //           borderBottom: simulationMode ? '2px solid #f59e0b' : '2px solid #10b981'
// // // //         }}>
// // // //           {simulationMode ? '🎮 Simulation Mode - Use arrow controls' : '🟢 Real-time GPS tracking active'}
// // // //         </div>
// // // //       )}

// // // //       {simulationMode && userLocation && (
// // // //         <div style={{
// // // //           position: 'fixed',
// // // //           bottom: '2rem',
// // // //           right: '2rem',
// // // //           zIndex: 1000,
// // // //           background: 'white',
// // // //           borderRadius: '16px',
// // // //           padding: '1.5rem',
// // // //           boxShadow: '0 8px 24px rgba(0,0,0,0.15)',
// // // //           border: '2px solid #0066cc'
// // // //         }}>
// // // //           <div style={{ 
// // // //             textAlign: 'center', 
// // // //             marginBottom: '1rem',
// // // //             fontWeight: '600',
// // // //             color: '#1e293b',
// // // //             fontSize: '0.875rem'
// // // //           }}>
// // // //             Movement Controls
// // // //           </div>
// // // //           <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.5rem' }}>
// // // //             <div></div>
// // // //             <button
// // // //               onClick={() => moveLocation('up')}
// // // //               style={{
// // // //                 padding: '1rem',
// // // //                 background: '#0066cc',
// // // //                 color: 'white',
// // // //                 border: 'none',
// // // //                 borderRadius: '8px',
// // // //                 cursor: 'pointer',
// // // //                 display: 'flex',
// // // //                 alignItems: 'center',
// // // //                 justifyContent: 'center'
// // // //               }}
// // // //             >
// // // //               <ArrowUp size={24} />
// // // //             </button>
// // // //             <div></div>
            
// // // //             <button
// // // //               onClick={() => moveLocation('left')}
// // // //               style={{
// // // //                 padding: '1rem',
// // // //                 background: '#0066cc',
// // // //                 color: 'white',
// // // //                 border: 'none',
// // // //                 borderRadius: '8px',
// // // //                 cursor: 'pointer',
// // // //                 display: 'flex',
// // // //                 alignItems: 'center',
// // // //                 justifyContent: 'center'
// // // //               }}
// // // //             >
// // // //               <ArrowLeft size={24} />
// // // //             </button>
// // // //             <div style={{
// // // //               padding: '1rem',
// // // //               background: '#f1f5f9',
// // // //               borderRadius: '8px',
// // // //               display: 'flex',
// // // //               alignItems: 'center',
// // // //               justifyContent: 'center',
// // // //               fontSize: '0.75rem',
// // // //               color: '#64748b',
// // // //               fontWeight: '500'
// // // //             }}>
// // // //               10m
// // // //             </div>
// // // //             <button
// // // //               onClick={() => moveLocation('right')}
// // // //               style={{
// // // //                 padding: '1rem',
// // // //                 background: '#0066cc',
// // // //                 color: 'white',
// // // //                 border: 'none',
// // // //                 borderRadius: '8px',
// // // //                 cursor: 'pointer',
// // // //                 display: 'flex',
// // // //                 alignItems: 'center',
// // // //                 justifyContent: 'center'
// // // //               }}
// // // //             >
// // // //               <ArrowRight size={24} />
// // // //             </button>
            
// // // //             <div></div>
// // // //             <button
// // // //               onClick={() => moveLocation('down')}
// // // //               style={{
// // // //                 padding: '1rem',
// // // //                 background: '#0066cc',
// // // //                 color: 'white',
// // // //                 border: 'none',
// // // //                 borderRadius: '8px',
// // // //                 cursor: 'pointer',
// // // //                 display: 'flex',
// // // //                 alignItems: 'center',
// // // //                 justifyContent: 'center'
// // // //               }}
// // // //             >
// // // //               <ArrowDown size={24} />
// // // //             </button>
// // // //             <div></div>
// // // //           </div>
// // // //         </div>
// // // //       )}

// // // //       <div style={{ display: 'flex', flex: 1, overflow: 'hidden' }}>
// // // //         <aside style={{
// // // //           width: '320px',
// // // //           background: 'white',
// // // //           borderRight: '1px solid #e2e8f0',
// // // //           overflowY: 'auto',
// // // //           display: 'flex',
// // // //           flexDirection: 'column'
// // // //         }}>
// // // //           <div style={{ padding: '1.5rem' }}>
// // // //             <div style={{
// // // //               display: 'flex',
// // // //               gap: '0.5rem',
// // // //               marginBottom: '1.5rem'
// // // //             }}>
// // // //               <button
// // // //                 onClick={() => setViewMode('map')}
// // // //                 style={{
// // // //                   flex: 1,
// // // //                   padding: '0.75rem',
// // // //                   background: viewMode === 'map' ? '#0066cc' : '#f1f5f9',
// // // //                   color: viewMode === 'map' ? 'white' : '#475569',
// // // //                   border: 'none',
// // // //                   borderRadius: '8px',
// // // //                   cursor: 'pointer',
// // // //                   fontWeight: '500',
// // // //                   fontSize: '0.875rem'
// // // //                 }}
// // // //               >
// // // //                 <MapPin size={16} style={{ marginRight: '0.5rem', verticalAlign: 'middle' }} />
// // // //                 Map
// // // //               </button>
// // // //               <button
// // // //                 onClick={() => selectedStore && setViewMode('dashboard')}
// // // //                 disabled={!selectedStore}
// // // //                 style={{
// // // //                   flex: 1,
// // // //                   padding: '0.75rem',
// // // //                   background: viewMode === 'dashboard' ? '#0066cc' : '#f1f5f9',
// // // //                   color: viewMode === 'dashboard' ? 'white' : '#475569',
// // // //                   border: 'none',
// // // //                   borderRadius: '8px',
// // // //                   cursor: selectedStore ? 'pointer' : 'not-allowed',
// // // //                   fontWeight: '500',
// // // //                   fontSize: '0.875rem',
// // // //                   opacity: selectedStore ? 1 : 0.5
// // // //                 }}
// // // //               >
// // // //                 <TrendingUp size={16} style={{ marginRight: '0.5rem', verticalAlign: 'middle' }} />
// // // //                 KPIs
// // // //               </button>
// // // //             </div>

// // // //             <h3 style={{
// // // //               margin: '0 0 1rem 0',
// // // //               fontSize: '1rem',
// // // //               fontWeight: '600',
// // // //               color: '#1e293b',
// // // //               display: 'flex',
// // // //               alignItems: 'center',
// // // //               gap: '0.5rem'
// // // //             }}>
// // // //               <Navigation size={18} />
// // // //               Nearby ({nearbyStores.length})
// // // //             </h3>
// // // //           </div>

// // // //           <div style={{ flex: 1, overflowY: 'auto' }}>
// // // //             {loading ? (
// // // //               <div style={{ padding: '2rem', textAlign: 'center', color: '#64748b' }}>
// // // //                 Loading...
// // // //               </div>
// // // //             ) : nearbyStores.length === 0 ? (
// // // //               <div style={{ padding: '2rem', textAlign: 'center', color: '#64748b' }}>
// // // //                 No stores nearby
// // // //               </div>
// // // //             ) : (
// // // //               nearbyStores.map(store => (
// // // //                 <div
// // // //                   key={store.id}
// // // //                   onClick={() => handleStoreSelect(store)}
// // // //                   style={{
// // // //                     padding: '1rem 1.5rem',
// // // //                     borderBottom: '1px solid #f1f5f9',
// // // //                     cursor: 'pointer',
// // // //                     background: selectedStore?.id === store.id ? '#eff6ff' : 'transparent'
// // // //                   }}
// // // //                 >
// // // //                   <div style={{
// // // //                     display: 'flex',
// // // //                     justifyContent: 'space-between',
// // // //                     alignItems: 'flex-start',
// // // //                     marginBottom: '0.5rem'
// // // //                   }}>
// // // //                     <h4 style={{
// // // //                       margin: 0,
// // // //                       fontSize: '0.9rem',
// // // //                       fontWeight: '600',
// // // //                       color: '#1e293b'
// // // //                     }}>
// // // //                       {store.name}
// // // //                     </h4>
// // // //                     <span style={{
// // // //                       padding: '0.25rem 0.75rem',
// // // //                       borderRadius: '12px',
// // // //                       fontSize: '0.75rem',
// // // //                       fontWeight: '500',
// // // //                       background: store.status === 'open' ? '#dcfce7' : '#fee2e2',
// // // //                       color: store.status === 'open' ? '#166534' : '#991b1b'
// // // //                     }}>
// // // //                       {store.status === 'open' ? 'Open' : 'Closed'}
// // // //                     </span>
// // // //                   </div>
// // // //                   <p style={{
// // // //                     margin: '0 0 0.5rem 0',
// // // //                     fontSize: '0.8rem',
// // // //                     color: '#64748b'
// // // //                   }}>
// // // //                     {store.address}
// // // //                   </p>
// // // //                   <div style={{
// // // //                     display: 'flex',
// // // //                     justifyContent: 'space-between'
// // // //                   }}>
// // // //                     <span style={{
// // // //                       fontSize: '0.8rem',
// // // //                       color: '#0066cc',
// // // //                       fontWeight: '500'
// // // //                     }}>
// // // //                       {store.distance.toFixed(1)} km
// // // //                     </span>
// // // //                     <span style={{
// // // //                       fontSize: '0.75rem',
// // // //                       color: '#64748b'
// // // //                     }}>
// // // //                       {store.openingTime} - {store.closingTime}
// // // //                     </span>
// // // //                   </div>
// // // //                 </div>
// // // //               ))
// // // //             )}
// // // //           </div>
// // // //         </aside>

// // // //         <main style={{ flex: 1, position: 'relative', overflow: 'hidden' }}>
// // // //           <div 
// // // //             id="map" 
// // // //             style={{ 
// // // //               width: '100%', 
// // // //               height: '100%', 
// // // //               display: viewMode === 'map' ? 'block' : 'none' 
// // // //             }}
// // // //           ></div>

// // // //           {viewMode === 'dashboard' && selectedStore && (
// // // //             <div style={{
// // // //               height: '100%',
// // // //               overflowY: 'auto',
// // // //               padding: '2rem',
// // // //               background: '#f8fafc'
// // // //             }}>
// // // //               <div style={{
// // // //                 background: 'white',
// // // //                 borderRadius: '12px',
// // // //                 padding: '2rem',
// // // //                 marginBottom: '1.5rem',
// // // //                 boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
// // // //               }}>
// // // //                 <h2 style={{
// // // //                   margin: '0 0 0.5rem 0',
// // // //                   fontSize: '1.75rem',
// // // //                   fontWeight: '600',
// // // //                   color: '#1e293b'
// // // //                 }}>
// // // //                   {selectedStore.name}
// // // //                 </h2>
// // // //                 <p style={{
// // // //                   margin: 0,
// // // //                   color: '#64748b'
// // // //                 }}>
// // // //                   {selectedStore.address}
// // // //                 </p>
// // // //               </div>

// // // //               <div style={{
// // // //                 display: 'grid',
// // // //                 gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
// // // //                 gap: '1.5rem'
// // // //               }}>
// // // //                 <div style={{
// // // //                   background: 'linear-gradient(135deg, #0066cc 0%, #004d99 100%)',
// // // //                   color: 'white',
// // // //                   padding: '1.5rem',
// // // //                   borderRadius: '12px'
// // // //                 }}>
// // // //                   <div style={{ fontSize: '0.875rem', opacity: 0.9, marginBottom: '0.5rem' }}>Daily Sales</div>
// // // //                   <div style={{ fontSize: '2rem', fontWeight: '700' }}>
// // // //                     {formatCurrency(selectedStore.kpis.dailySales)}
// // // //                   </div>
// // // //                 </div>

// // // //                 <div style={{
// // // //                   background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
// // // //                   color: 'white',
// // // //                   padding: '1.5rem',
// // // //                   borderRadius: '12px'
// // // //                 }}>
// // // //                   <div style={{ fontSize: '0.875rem', opacity: 0.9, marginBottom: '0.5rem' }}>Monthly Sales</div>
// // // //                   <div style={{ fontSize: '2rem', fontWeight: '700' }}>
// // // //                     {formatCurrency(selectedStore.kpis.monthlySales)}
// // // //                   </div>
// // // //                 </div>

// // // //                 <div style={{
// // // //                   background: 'linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)',
// // // //                   color: 'white',
// // // //                   padding: '1.5rem',
// // // //                   borderRadius: '12px'
// // // //                 }}>
// // // //                   <div style={{ fontSize: '0.875rem', opacity: 0.9, marginBottom: '0.5rem' }}>Footfall</div>
// // // //                   <div style={{ fontSize: '2rem', fontWeight: '700' }}>
// // // //                     {selectedStore.kpis.footfall}
// // // //                   </div>
// // // //                 </div>

// // // //                 <div style={{
// // // //                   background: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
// // // //                   color: 'white',
// // // //                   padding: '1.5rem',
// // // //                   borderRadius: '12px'
// // // //                 }}>
// // // //                   <div style={{ fontSize: '0.875rem', opacity: 0.9, marginBottom: '0.5rem' }}>Avg Ticket</div>
// // // //                   <div style={{ fontSize: '2rem', fontWeight: '700' }}>
// // // //                     {formatCurrency(selectedStore.kpis.averageTicketSize)}
// // // //                   </div>
// // // //                 </div>
// // // //               </div>
// // // //             </div>
// // // //           )}
// // // //         </main>
// // // //       </div>
// // // //     </div>
// // // //   );
// // // // };

// // // // export default App;
// // // import React, { useState, useEffect } from 'react';
// // // import { MapPin, Navigation, TrendingUp, Users, DollarSign, Package, Star, Clock, Phone, Calendar, ArrowUp, ArrowDown, ArrowLeft, ArrowRight } from 'lucide-react';

// // // const API_BASE_URL = 'http://localhost:3001/api';
// // // const GOOGLE_MAPS_API_KEY = 'AIzaSyBiXsMRxc7fLffJBQTzDhaTTBSxHux-Ygk';

// // // const App = () => {
// // //   const [stores, setStores] = useState([]);
// // //   const [nearbyStores, setNearbyStores] = useState([]);
// // //   const [selectedStore, setSelectedStore] = useState(null);
// // //   const [userLocation, setUserLocation] = useState(null);
// // //   const [map, setMap] = useState(null);
// // //   const [markers, setMarkers] = useState([]);
// // //   const [loading, setLoading] = useState(true);
// // //   const [viewMode, setViewMode] = useState('map');
// // //   const [locationError, setLocationError] = useState(null);
// // //   const [watchId, setWatchId] = useState(null);
// // //   const [userMarker, setUserMarker] = useState(null);
// // //   const [simulationMode, setSimulationMode] = useState(false);

// // //   useEffect(() => {
// // //     const script = document.createElement('script');
// // //     script.src = `https://maps.googleapis.com/maps/api/js?key=${GOOGLE_MAPS_API_KEY}`;
// // //     script.async = true;
// // //     script.onload = () => {
// // //       initMap();
// // //     };
// // //     document.head.appendChild(script);

// // //     return () => {
// // //       if (document.head.contains(script)) {
// // //         document.head.removeChild(script);
// // //       }
// // //       if (watchId !== null) {
// // //         navigator.geolocation.clearWatch(watchId);
// // //       }
// // //     };
// // //   }, []);

// // //   useEffect(() => {
// // //     if (userLocation && map && userMarker && stores.length > 0 && !simulationMode) {
// // //       // Only update in GPS mode, not in simulation mode
// // //       updateNearbyStoresList(userLocation);
// // //     }
// // //   }, [userLocation, stores.length, simulationMode]);

// // //   const initMap = () => {
// // //     console.log('Initializing map and requesting location...');
// // //     setLoading(true);

// // //     if (!navigator.geolocation) {
// // //       console.error('Geolocation is not supported by your browser');
// // //       setLocationError('Geolocation is not supported by your browser. Please use a modern browser with GPS support.');
// // //       setLoading(false);
// // //       return;
// // //     }

// // //     navigator.geolocation.getCurrentPosition(
// // //       (position) => {
// // //         console.log('Initial location obtained:', position.coords);
// // //         const userPos = {
// // //           lat: position.coords.latitude,
// // //           lng: position.coords.longitude
// // //         };
// // //         setUserLocation(userPos);
// // //         setLocationError(null);

// // //         const mapInstance = new window.google.maps.Map(document.getElementById('map'), {
// // //           center: userPos,
// // //           zoom: 15,
// // //           styles: [
// // //             {
// // //               featureType: 'poi',
// // //               elementType: 'labels',
// // //               stylers: [{ visibility: 'off' }]
// // //             }
// // //           ]
// // //         });

// // //         const marker = new window.google.maps.Marker({
// // //           position: userPos,
// // //           map: mapInstance,
// // //           icon: {
// // //             path: window.google.maps.SymbolPath.CIRCLE,
// // //             scale: 12,
// // //             fillColor: '#4285F4',
// // //             fillOpacity: 1,
// // //             strokeColor: '#ffffff',
// // //             strokeWeight: 4
// // //           },
// // //           title: 'Your Location',
// // //           zIndex: 1000
// // //         });
// // //         setUserMarker(marker);

// // //         setMap(mapInstance);
// // //         fetchStoresAndDisplay(mapInstance, userPos);

// // //         // Start GPS tracking immediately (not in simulation mode initially)
// // //         startLocationTracking(mapInstance, marker);
// // //       },
// // //       (error) => {
// // //         console.error('Geolocation error:', error.code, error.message);
// // //         let errorMsg = '';
// // //         switch(error.code) {
// // //           case error.PERMISSION_DENIED:
// // //             errorMsg = '❌ Location permission denied. Please enable location access in your browser settings and reload the page.';
// // //             break;
// // //           case error.POSITION_UNAVAILABLE:
// // //             errorMsg = '❌ Location information is unavailable. Please check your device GPS settings.';
// // //             break;
// // //           case error.TIMEOUT:
// // //             errorMsg = '❌ Location request timed out. Please check your internet connection.';
// // //             break;
// // //           default:
// // //             errorMsg = '❌ An unknown error occurred while getting your location.';
// // //         }
// // //         setLocationError(errorMsg);
// // //         setLoading(false);
// // //       },
// // //       {
// // //         enableHighAccuracy: true,
// // //         timeout: 15000,
// // //         maximumAge: 0
// // //       }
// // //     );
// // //   };

// // //   const startLocationTracking = (mapInstance, marker) => {
// // //     console.log('Starting real-time GPS tracking...');
    
// // //     const id = navigator.geolocation.watchPosition(
// // //       (position) => {
// // //         if (simulationMode) {
// // //           console.log('GPS update ignored - Simulation mode active');
// // //           return;
// // //         }
        
// // //         const newPos = {
// // //           lat: position.coords.latitude,
// // //           lng: position.coords.longitude
// // //         };
        
// // //         console.log('GPS Location updated:', newPos);
// // //         setUserLocation(newPos);
// // //         marker.setPosition(newPos);
// // //         mapInstance.setCenter(newPos);
// // //         checkNearbyStores(newPos);
// // //       },
// // //       (error) => {
// // //         console.error('Tracking error:', error.message);
// // //       },
// // //       {
// // //         enableHighAccuracy: true,
// // //         timeout: 10000,
// // //         maximumAge: 0
// // //       }
// // //     );
    
// // //     setWatchId(id);
// // //   };

// // //   const moveLocation = (direction) => {
// // //     if (!userLocation) return;

// // //     const step = 0.01;
// // //     let newLat = userLocation.lat;
// // //     let newLng = userLocation.lng;

// // //     switch(direction) {
// // //       case 'up':
// // //         newLat += step;
// // //         break;
// // //       case 'down':
// // //         newLat -= step;
// // //         break;
// // //       case 'left':
// // //         newLng -= step;
// // //         break;
// // //       case 'right':
// // //         newLng += step;
// // //         break;
// // //       default:
// // //         return;
// // //     }

// // //     const newPos = { lat: newLat, lng: newLng };
// // //     console.log('Simulated location:', newPos);
// // //     setUserLocation(newPos);
    
// // //     if (userMarker) {
// // //       userMarker.setPosition(newPos);
// // //     }
// // //     if (map) {
// // //       map.panTo(newPos);
// // //     }
    
// // //     // Check distances immediately
// // //     if (stores.length > 0) {
// // //       stores.forEach(store => {
// // //         const distance = calculateDistance(
// // //           newPos.lat,
// // //           newPos.lng,
// // //           store.latitude,
// // //           store.longitude
// // //         );
        
// // //         const distanceInMeters = (distance * 1000).toFixed(0);
// // //         console.log(`Distance to ${store.name}: ${distanceInMeters} meters`);
        
// // //         if (distance < 0.1 && (!selectedStore || selectedStore.id !== store.id)) {
// // //           console.log(`🎯 AUTO-OPENING: You are within 100m of ${store.name}!`);
// // //           handleStoreSelect(store);
// // //           recordVisit(store.id);
// // //         }
// // //       });
// // //     }
// // //   };

// // //   const checkNearbyStores = (currentPos) => {
// // //     if (stores.length === 0) {
// // //       console.log('No stores loaded yet');
// // //       return;
// // //     }
    
// // //     stores.forEach(store => {
// // //       const distance = calculateDistance(
// // //         currentPos.lat,
// // //         currentPos.lng,
// // //         store.latitude,
// // //         store.longitude
// // //       );
      
// // //       const distanceInMeters = (distance * 1000).toFixed(0);
      
// // //       if (distance < 0.1) {
// // //         console.log(`✅ WITHIN RANGE: ${store.name} - ${distanceInMeters}m away`);
// // //         if (!selectedStore || selectedStore.id !== store.id) {
// // //           console.log(`🎯 AUTO-OPENING DASHBOARD for ${store.name}`);
// // //           handleStoreSelect(store);
// // //           recordVisit(store.id);
// // //         }
// // //       }
// // //     });
// // //   };

// // //   const updateNearbyStoresList = async (userPos) => {
// // //     try {
// // //       const nearbyResponse = await fetch(
// // //         `${API_BASE_URL}/stores/nearby?lat=${userPos.lat}&lng=${userPos.lng}&radius=10`
// // //       );
// // //       const nearby = await nearbyResponse.json();
// // //       setNearbyStores(nearby);
// // //     } catch (error) {
// // //       console.error('Error updating nearby stores:', error);
// // //     }
// // //   };

// // //   const fetchStoresAndDisplay = async (mapInstance, userPos) => {
// // //     try {
// // //       const response = await fetch(`${API_BASE_URL}/stores`);
// // //       const allStores = await response.json();
// // //       setStores(allStores);

// // //       const nearbyResponse = await fetch(
// // //         `${API_BASE_URL}/stores/nearby?lat=${userPos.lat}&lng=${userPos.lng}&radius=10`
// // //       );
// // //       const nearby = await nearbyResponse.json();
// // //       setNearbyStores(nearby);

// // //       displayStoreMarkers(mapInstance, allStores, userPos);
// // //       setLoading(false);
// // //     } catch (error) {
// // //       console.error('Error fetching stores:', error);
// // //       setLoading(false);
// // //     }
// // //   };

// // //   const displayStoreMarkers = (mapInstance, storesToDisplay) => {
// // //     markers.forEach(marker => marker.setMap(null));
// // //     const newMarkers = [];

// // //     storesToDisplay.forEach(store => {
// // //       const markerColor = store.status === 'open' ? '#10b981' : '#ef4444';
// // //       const svgMarker = `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32">
// // //         <circle cx="16" cy="16" r="14" fill="${markerColor}" stroke="white" stroke-width="2"/>
// // //         <text x="16" y="21" font-size="16" text-anchor="middle" fill="white" font-weight="bold">M</text>
// // //       </svg>`;

// // //       const marker = new window.google.maps.Marker({
// // //         position: { lat: store.latitude, lng: store.longitude },
// // //         map: mapInstance,
// // //         title: store.name,
// // //         icon: {
// // //           url: 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svgMarker),
// // //           scaledSize: new window.google.maps.Size(32, 32)
// // //         }
// // //       });

// // //       marker.addListener('click', () => {
// // //         handleStoreSelect(store);
// // //       });

// // //       newMarkers.push(marker);
// // //     });

// // //     setMarkers(newMarkers);
// // //   };

// // //   const handleStoreSelect = (store) => {
// // //     setSelectedStore(store);
// // //     setViewMode('dashboard');
// // //   };

// // //   const calculateDistance = (lat1, lon1, lat2, lon2) => {
// // //     const R = 6371;
// // //     const dLat = (lat2 - lat1) * Math.PI / 180;
// // //     const dLon = (lon2 - lon1) * Math.PI / 180;
// // //     const a = 
// // //       Math.sin(dLat/2) * Math.sin(dLat/2) +
// // //       Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
// // //       Math.sin(dLon/2) * Math.sin(dLon/2);
// // //     const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
// // //     return R * c;
// // //   };

// // //   const recordVisit = async (storeId) => {
// // //     try {
// // //       await fetch(`${API_BASE_URL}/stores/${storeId}/visit`, {
// // //         method: 'POST'
// // //       });
// // //       console.log(`✅ Visit recorded for store ${storeId}`);
// // //     } catch (error) {
// // //       console.error('Error recording visit:', error);
// // //     }
// // //   };

// // //   const formatCurrency = (amount) => {
// // //     return new Intl.NumberFormat('en-IN', {
// // //       style: 'currency',
// // //       currency: 'INR',
// // //       maximumFractionDigits: 0
// // //     }).format(amount);
// // //   };

// // //   const toggleSimulationMode = () => {
// // //     const newMode = !simulationMode;
// // //     setSimulationMode(newMode);
    
// // //     if (newMode && watchId !== null) {
// // //       navigator.geolocation.clearWatch(watchId);
// // //       setWatchId(null);
// // //       console.log('🎮 Simulation mode enabled');
// // //     } else if (!newMode && userMarker && map) {
// // //       startLocationTracking(map, userMarker);
// // //       console.log('📍 GPS tracking resumed');
// // //     }
// // //   };

// // //   return (
// // //     <div style={{ 
// // //       fontFamily: 'system-ui, -apple-system, sans-serif',
// // //       height: '100vh',
// // //       display: 'flex',
// // //       flexDirection: 'column',
// // //       background: '#f8fafc'
// // //     }}>
// // //       <header style={{
// // //         background: 'linear-gradient(135deg, #0066cc 0%, #004d99 100%)',
// // //         color: 'white',
// // //         padding: '1rem 2rem',
// // //         boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
// // //       }}>
// // //         <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
// // //           <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
// // //             <div style={{
// // //               width: '48px',
// // //               height: '48px',
// // //               background: 'white',
// // //               borderRadius: '12px',
// // //               display: 'flex',
// // //               alignItems: 'center',
// // //               justifyContent: 'center',
// // //               fontSize: '24px',
// // //               fontWeight: 'bold',
// // //               color: '#0066cc'
// // //             }}>
// // //               MD
// // //             </div>
// // //             <div>
// // //               <h1 style={{ margin: 0, fontSize: '1.5rem', fontWeight: '600' }}>
// // //                 Mother Dairy Store Locator
// // //               </h1>
// // //               <p style={{ margin: 0, fontSize: '0.875rem', opacity: 0.9 }}>
// // //                 Store Executive Dashboard
// // //               </p>
// // //             </div>
// // //           </div>
          
// // //           <button
// // //             onClick={toggleSimulationMode}
// // //             style={{
// // //               padding: '0.75rem 1.5rem',
// // //               background: simulationMode ? '#10b981' : 'rgba(255,255,255,0.2)',
// // //               color: 'white',
// // //               border: '2px solid white',
// // //               borderRadius: '8px',
// // //               cursor: 'pointer',
// // //               fontWeight: '600',
// // //               fontSize: '0.875rem'
// // //             }}
// // //           >
// // //             {simulationMode ? '🎮 Simulation ON' : '📍 GPS Mode'}
// // //           </button>
// // //         </div>
// // //       </header>

// // //       {locationError && (
// // //         <div style={{
// // //           background: '#fee2e2',
// // //           color: '#991b1b',
// // //           padding: '1rem 2rem',
// // //           textAlign: 'center',
// // //           fontSize: '0.875rem',
// // //           fontWeight: '500',
// // //           borderBottom: '2px solid #ef4444'
// // //         }}>
// // //           {locationError}
// // //         </div>
// // //       )}

// // //       {userLocation && !locationError && (
// // //         <div style={{
// // //           background: simulationMode ? '#fef3c7' : '#dcfce7',
// // //           color: simulationMode ? '#92400e' : '#166534',
// // //           padding: '0.75rem 2rem',
// // //           textAlign: 'center',
// // //           fontSize: '0.875rem',
// // //           fontWeight: '500',
// // //           borderBottom: simulationMode ? '2px solid #f59e0b' : '2px solid #10b981'
// // //         }}>
// // //           {simulationMode ? '🎮 Simulation Mode - Use arrow controls' : '🟢 Real-time GPS tracking active'}
// // //         </div>
// // //       )}

// // //       {simulationMode && userLocation && (
// // //         <div style={{
// // //           position: 'fixed',
// // //           bottom: '2rem',
// // //           right: '2rem',
// // //           zIndex: 1000,
// // //           background: 'white',
// // //           borderRadius: '16px',
// // //           padding: '1.5rem',
// // //           boxShadow: '0 8px 24px rgba(0,0,0,0.15)',
// // //           border: '2px solid #0066cc'
// // //         }}>
// // //           <div style={{ 
// // //             textAlign: 'center', 
// // //             marginBottom: '1rem',
// // //             fontWeight: '600',
// // //             color: '#1e293b',
// // //             fontSize: '0.875rem'
// // //           }}>
// // //             Movement Controls
// // //           </div>
// // //           <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.5rem' }}>
// // //             <div></div>
// // //             <button
// // //               onClick={() => moveLocation('up')}
// // //               style={{
// // //                 padding: '1rem',
// // //                 background: '#0066cc',
// // //                 color: 'white',
// // //                 border: 'none',
// // //                 borderRadius: '8px',
// // //                 cursor: 'pointer',
// // //                 display: 'flex',
// // //                 alignItems: 'center',
// // //                 justifyContent: 'center'
// // //               }}
// // //             >
// // //               <ArrowUp size={24} />
// // //             </button>
// // //             <div></div>
            
// // //             <button
// // //               onClick={() => moveLocation('left')}
// // //               style={{
// // //                 padding: '1rem',
// // //                 background: '#0066cc',
// // //                 color: 'white',
// // //                 border: 'none',
// // //                 borderRadius: '8px',
// // //                 cursor: 'pointer',
// // //                 display: 'flex',
// // //                 alignItems: 'center',
// // //                 justifyContent: 'center'
// // //               }}
// // //             >
// // //               <ArrowLeft size={24} />
// // //             </button>
// // //             <div style={{
// // //               padding: '1rem',
// // //               background: '#f1f5f9',
// // //               borderRadius: '8px',
// // //               display: 'flex',
// // //               alignItems: 'center',
// // //               justifyContent: 'center',
// // //               fontSize: '0.75rem',
// // //               color: '#64748b',
// // //               fontWeight: '500'
// // //             }}>
// // //               10m
// // //             </div>
// // //             <button
// // //               onClick={() => moveLocation('right')}
// // //               style={{
// // //                 padding: '1rem',
// // //                 background: '#0066cc',
// // //                 color: 'white',
// // //                 border: 'none',
// // //                 borderRadius: '8px',
// // //                 cursor: 'pointer',
// // //                 display: 'flex',
// // //                 alignItems: 'center',
// // //                 justifyContent: 'center'
// // //               }}
// // //             >
// // //               <ArrowRight size={24} />
// // //             </button>
            
// // //             <div></div>
// // //             <button
// // //               onClick={() => moveLocation('down')}
// // //               style={{
// // //                 padding: '1rem',
// // //                 background: '#0066cc',
// // //                 color: 'white',
// // //                 border: 'none',
// // //                 borderRadius: '8px',
// // //                 cursor: 'pointer',
// // //                 display: 'flex',
// // //                 alignItems: 'center',
// // //                 justifyContent: 'center'
// // //               }}
// // //             >
// // //               <ArrowDown size={24} />
// // //             </button>
// // //             <div></div>
// // //           </div>
// // //         </div>
// // //       )}

// // //       <div style={{ display: 'flex', flex: 1, overflow: 'hidden' }}>
// // //         <aside style={{
// // //           width: '320px',
// // //           background: 'white',
// // //           borderRight: '1px solid #e2e8f0',
// // //           overflowY: 'auto',
// // //           display: 'flex',
// // //           flexDirection: 'column'
// // //         }}>
// // //           <div style={{ padding: '1.5rem' }}>
// // //             <div style={{
// // //               display: 'flex',
// // //               gap: '0.5rem',
// // //               marginBottom: '1.5rem'
// // //             }}>
// // //               <button
// // //                 onClick={() => setViewMode('map')}
// // //                 style={{
// // //                   flex: 1,
// // //                   padding: '0.75rem',
// // //                   background: viewMode === 'map' ? '#0066cc' : '#f1f5f9',
// // //                   color: viewMode === 'map' ? 'white' : '#475569',
// // //                   border: 'none',
// // //                   borderRadius: '8px',
// // //                   cursor: 'pointer',
// // //                   fontWeight: '500',
// // //                   fontSize: '0.875rem'
// // //                 }}
// // //               >
// // //                 <MapPin size={16} style={{ marginRight: '0.5rem', verticalAlign: 'middle' }} />
// // //                 Map
// // //               </button>
// // //               <button
// // //                 onClick={() => selectedStore && setViewMode('dashboard')}
// // //                 disabled={!selectedStore}
// // //                 style={{
// // //                   flex: 1,
// // //                   padding: '0.75rem',
// // //                   background: viewMode === 'dashboard' ? '#0066cc' : '#f1f5f9',
// // //                   color: viewMode === 'dashboard' ? 'white' : '#475569',
// // //                   border: 'none',
// // //                   borderRadius: '8px',
// // //                   cursor: selectedStore ? 'pointer' : 'not-allowed',
// // //                   fontWeight: '500',
// // //                   fontSize: '0.875rem',
// // //                   opacity: selectedStore ? 1 : 0.5
// // //                 }}
// // //               >
// // //                 <TrendingUp size={16} style={{ marginRight: '0.5rem', verticalAlign: 'middle' }} />
// // //                 KPIs
// // //               </button>
// // //             </div>

// // //             <h3 style={{
// // //               margin: '0 0 1rem 0',
// // //               fontSize: '1rem',
// // //               fontWeight: '600',
// // //               color: '#1e293b',
// // //               display: 'flex',
// // //               alignItems: 'center',
// // //               gap: '0.5rem'
// // //             }}>
// // //               <Navigation size={18} />
// // //               Nearby ({nearbyStores.length})
// // //             </h3>
// // //           </div>

// // //           <div style={{ flex: 1, overflowY: 'auto' }}>
// // //             {loading ? (
// // //               <div style={{ padding: '2rem', textAlign: 'center', color: '#64748b' }}>
// // //                 Loading...
// // //               </div>
// // //             ) : nearbyStores.length === 0 ? (
// // //               <div style={{ padding: '2rem', textAlign: 'center', color: '#64748b' }}>
// // //                 No stores nearby
// // //               </div>
// // //             ) : (
// // //               nearbyStores.map(store => (
// // //                 <div
// // //                   key={store.id}
// // //                   onClick={() => handleStoreSelect(store)}
// // //                   style={{
// // //                     padding: '1rem 1.5rem',
// // //                     borderBottom: '1px solid #f1f5f9',
// // //                     cursor: 'pointer',
// // //                     background: selectedStore?.id === store.id ? '#eff6ff' : 'transparent'
// // //                   }}
// // //                 >
// // //                   <div style={{
// // //                     display: 'flex',
// // //                     justifyContent: 'space-between',
// // //                     alignItems: 'flex-start',
// // //                     marginBottom: '0.5rem'
// // //                   }}>
// // //                     <h4 style={{
// // //                       margin: 0,
// // //                       fontSize: '0.9rem',
// // //                       fontWeight: '600',
// // //                       color: '#1e293b'
// // //                     }}>
// // //                       {store.name}
// // //                     </h4>
// // //                     <span style={{
// // //                       padding: '0.25rem 0.75rem',
// // //                       borderRadius: '12px',
// // //                       fontSize: '0.75rem',
// // //                       fontWeight: '500',
// // //                       background: store.status === 'open' ? '#dcfce7' : '#fee2e2',
// // //                       color: store.status === 'open' ? '#166534' : '#991b1b'
// // //                     }}>
// // //                       {store.status === 'open' ? 'Open' : 'Closed'}
// // //                     </span>
// // //                   </div>
// // //                   <p style={{
// // //                     margin: '0 0 0.5rem 0',
// // //                     fontSize: '0.8rem',
// // //                     color: '#64748b'
// // //                   }}>
// // //                     {store.address}
// // //                   </p>
// // //                   <div style={{
// // //                     display: 'flex',
// // //                     justifyContent: 'space-between'
// // //                   }}>
// // //                     <span style={{
// // //                       fontSize: '0.8rem',
// // //                       color: '#0066cc',
// // //                       fontWeight: '500'
// // //                     }}>
// // //                       {store.distance.toFixed(1)} km
// // //                     </span>
// // //                     <span style={{
// // //                       fontSize: '0.75rem',
// // //                       color: '#64748b'
// // //                     }}>
// // //                       {store.openingTime} - {store.closingTime}
// // //                     </span>
// // //                   </div>
// // //                 </div>
// // //               ))
// // //             )}
// // //           </div>
// // //         </aside>

// // //         <main style={{ flex: 1, position: 'relative', overflow: 'hidden' }}>
// // //           <div 
// // //             id="map" 
// // //             style={{ 
// // //               width: '100%', 
// // //               height: '100%', 
// // //               display: viewMode === 'map' ? 'block' : 'none' 
// // //             }}
// // //           ></div>

// // //           {viewMode === 'dashboard' && selectedStore && (
// // //             <div style={{
// // //               height: '100%',
// // //               overflowY: 'auto',
// // //               padding: '2rem',
// // //               background: '#f8fafc'
// // //             }}>
// // //               <div style={{
// // //                 background: 'white',
// // //                 borderRadius: '12px',
// // //                 padding: '2rem',
// // //                 marginBottom: '1.5rem',
// // //                 boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
// // //               }}>
// // //                 <h2 style={{
// // //                   margin: '0 0 0.5rem 0',
// // //                   fontSize: '1.75rem',
// // //                   fontWeight: '600',
// // //                   color: '#1e293b'
// // //                 }}>
// // //                   {selectedStore.name}
// // //                 </h2>
// // //                 <p style={{
// // //                   margin: 0,
// // //                   color: '#64748b'
// // //                 }}>
// // //                   {selectedStore.address}
// // //                 </p>
// // //               </div>

// // //               <div style={{
// // //                 display: 'grid',
// // //                 gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
// // //                 gap: '1.5rem'
// // //               }}>
// // //                 <div style={{
// // //                   background: 'linear-gradient(135deg, #0066cc 0%, #004d99 100%)',
// // //                   color: 'white',
// // //                   padding: '1.5rem',
// // //                   borderRadius: '12px'
// // //                 }}>
// // //                   <div style={{ fontSize: '0.875rem', opacity: 0.9, marginBottom: '0.5rem' }}>Daily Sales</div>
// // //                   <div style={{ fontSize: '2rem', fontWeight: '700' }}>
// // //                     {formatCurrency(selectedStore.kpis.dailySales)}
// // //                   </div>
// // //                 </div>

// // //                 <div style={{
// // //                   background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
// // //                   color: 'white',
// // //                   padding: '1.5rem',
// // //                   borderRadius: '12px'
// // //                 }}>
// // //                   <div style={{ fontSize: '0.875rem', opacity: 0.9, marginBottom: '0.5rem' }}>Monthly Sales</div>
// // //                   <div style={{ fontSize: '2rem', fontWeight: '700' }}>
// // //                     {formatCurrency(selectedStore.kpis.monthlySales)}
// // //                   </div>
// // //                 </div>

// // //                 <div style={{
// // //                   background: 'linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)',
// // //                   color: 'white',
// // //                   padding: '1.5rem',
// // //                   borderRadius: '12px'
// // //                 }}>
// // //                   <div style={{ fontSize: '0.875rem', opacity: 0.9, marginBottom: '0.5rem' }}>Footfall</div>
// // //                   <div style={{ fontSize: '2rem', fontWeight: '700' }}>
// // //                     {selectedStore.kpis.footfall}
// // //                   </div>
// // //                 </div>

// // //                 <div style={{
// // //                   background: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
// // //                   color: 'white',
// // //                   padding: '1.5rem',
// // //                   borderRadius: '12px'
// // //                 }}>
// // //                   <div style={{ fontSize: '0.875rem', opacity: 0.9, marginBottom: '0.5rem' }}>Avg Ticket</div>
// // //                   <div style={{ fontSize: '2rem', fontWeight: '700' }}>
// // //                     {formatCurrency(selectedStore.kpis.averageTicketSize)}
// // //                   </div>
// // //                 </div>
// // //               </div>
// // //             </div>
// // //           )}
// // //         </main>
// // //       </div>
// // //     </div>
// // //   );
// // // };

// // // export default App;

// // import React, { useState, useEffect, useRef } from 'react';
// // import { MapPin, Navigation, TrendingUp, Users, DollarSign, Package, Star, Clock, Phone, Calendar, ArrowUp, ArrowDown, ArrowLeft, ArrowRight } from 'lucide-react';

// // const API_BASE_URL = 'http://localhost:3001/api';
// // const GOOGLE_MAPS_API_KEY = 'AIzaSyBiXsMRxc7fLffJBQTzDhaTTBSxHux-Ygk';

// // const App = () => {
// //   const [stores, setStores] = useState([]);
// //   const [nearbyStores, setNearbyStores] = useState([]);
// //   const [selectedStore, setSelectedStore] = useState(null);
// //   const [userLocation, setUserLocation] = useState(null);
// //   const [map, setMap] = useState(null);
// //   const [markers, setMarkers] = useState([]);
// //   const [loading, setLoading] = useState(true);
// //   const [viewMode, setViewMode] = useState('map');
// //   const [locationError, setLocationError] = useState(null);
// //   const [userMarker, setUserMarker] = useState(null);
// //   const [simulationMode, setSimulationMode] = useState(false);
  
// //   const watchIdRef = useRef(null);
// //   const simulationModeRef = useRef(false);

// //   useEffect(() => {
// //     simulationModeRef.current = simulationMode;
// //   }, [simulationMode]);

// //   useEffect(() => {
// //     const script = document.createElement('script');
// //     script.src = `https://maps.googleapis.com/maps/api/js?key=${GOOGLE_MAPS_API_KEY}`;
// //     script.async = true;
// //     script.onload = () => {
// //       initMap();
// //     };
// //     document.head.appendChild(script);

// //     return () => {
// //       if (document.head.contains(script)) {
// //         document.head.removeChild(script);
// //       }
// //       if (watchIdRef.current !== null) {
// //         navigator.geolocation.clearWatch(watchIdRef.current);
// //       }
// //     };
// //   }, []);

// //   const initMap = () => {
// //     console.log('Initializing map and requesting location...');
// //     setLoading(true);

// //     if (!navigator.geolocation) {
// //       console.error('Geolocation is not supported by your browser');
// //       setLocationError('Geolocation is not supported by your browser. Please use a modern browser with GPS support.');
// //       setLoading(false);
// //       return;
// //     }

// //     navigator.geolocation.getCurrentPosition(
// //       (position) => {
// //         console.log('Initial location obtained:', position.coords);
// //         const userPos = {
// //           lat: position.coords.latitude,
// //           lng: position.coords.longitude
// //         };
// //         setUserLocation(userPos);
// //         setLocationError(null);

// //         const mapInstance = new window.google.maps.Map(document.getElementById('map'), {
// //           center: userPos,
// //           zoom: 15,
// //           styles: [
// //             {
// //               featureType: 'poi',
// //               elementType: 'labels',
// //               stylers: [{ visibility: 'off' }]
// //             }
// //           ]
// //         });

// //         const marker = new window.google.maps.Marker({
// //           position: userPos,
// //           map: mapInstance,
// //           icon: {
// //             path: window.google.maps.SymbolPath.CIRCLE,
// //             scale: 12,
// //             fillColor: '#4285F4',
// //             fillOpacity: 1,
// //             strokeColor: '#ffffff',
// //             strokeWeight: 4
// //           },
// //           title: 'Your Location',
// //           zIndex: 1000
// //         });
// //         setUserMarker(marker);

// //         setMap(mapInstance);
// //         fetchStoresAndDisplay(mapInstance, userPos);
// //         startLocationTracking(mapInstance, marker);
// //       },
// //       (error) => {
// //         console.error('Geolocation error:', error.code, error.message);
// //         let errorMsg = '';
// //         switch(error.code) {
// //           case error.PERMISSION_DENIED:
// //             errorMsg = '❌ Location permission denied. Please enable location access in your browser settings and reload the page.';
// //             break;
// //           case error.POSITION_UNAVAILABLE:
// //             errorMsg = '❌ Location information is unavailable. Please check your device GPS settings.';
// //             break;
// //           case error.TIMEOUT:
// //             errorMsg = '❌ Location request timed out. Please check your internet connection.';
// //             break;
// //           default:
// //             errorMsg = '❌ An unknown error occurred while getting your location.';
// //         }
// //         setLocationError(errorMsg);
// //         setLoading(false);
// //       },
// //       {
// //         enableHighAccuracy: true,
// //         timeout: 15000,
// //         maximumAge: 0
// //       }
// //     );
// //   };

// //   const startLocationTracking = (mapInstance, marker) => {
// //     console.log('Starting real-time GPS tracking...');
    
// //     const id = navigator.geolocation.watchPosition(
// //       (position) => {
// //         if (simulationModeRef.current) {
// //           console.log('🎮 GPS update BLOCKED - Simulation mode active');
// //           return;
// //         }
        
// //         const newPos = {
// //           lat: position.coords.latitude,
// //           lng: position.coords.longitude
// //         };
        
// //         console.log('📍 GPS Location updated:', newPos);
// //         setUserLocation(newPos);
// //         marker.setPosition(newPos);
// //         mapInstance.setCenter(newPos);
// //         checkNearbyStoresAndUpdate(newPos);
// //       },
// //       (error) => {
// //         console.error('Tracking error:', error.message);
// //       },
// //       {
// //         enableHighAccuracy: true,
// //         timeout: 10000,
// //         maximumAge: 0
// //       }
// //     );
    
// //     watchIdRef.current = id;
// //     console.log('GPS tracking started with ID:', id);
// //   };

// //   const moveLocation = (direction) => {
// //     if (!userLocation) return;

// //     const step = 0.0001;
// //     let newLat = userLocation.lat;
// //     let newLng = userLocation.lng;

// //     switch(direction) {
// //       case 'up':
// //         newLat += step;
// //         break;
// //       case 'down':
// //         newLat -= step;
// //         break;
// //       case 'left':
// //         newLng -= step;
// //         break;
// //       case 'right':
// //         newLng += step;
// //         break;
// //       default:
// //         return;
// //     }

// //     const newPos = { lat: newLat, lng: newLng };
// //     console.log('🎮 Simulated movement to:', newPos);
// //     setUserLocation(newPos);
    
// //     if (userMarker) {
// //       userMarker.setPosition(newPos);
// //     }
// //     if (map) {
// //       map.panTo(newPos);
// //     }
    
// //     checkNearbyStoresAndUpdate(newPos);
// //   };

// //   const checkNearbyStoresAndUpdate = async (currentPos) => {
// //     if (stores.length === 0) {
// //       console.log('⏳ No stores loaded yet');
// //       return;
// //     }
    
// //     console.log('🔍 Checking stores from position:', currentPos);
    
// //     // Update nearby stores list
// //     try {
// //       const nearbyResponse = await fetch(
// //         `${API_BASE_URL}/stores/nearby?lat=${currentPos.lat}&lng=${currentPos.lng}&radius=10`
// //       );
// //       const nearby = await nearbyResponse.json();
// //       setNearbyStores(nearby);
// //       console.log(`📍 Found ${nearby.length} nearby stores`);
// //     } catch (error) {
// //       console.error('Error updating nearby stores:', error);
// //     }
    
// //     // Check for auto-opening
// //     let foundNearby = false;
// //     stores.forEach(store => {
// //       const distance = calculateDistance(
// //         currentPos.lat,
// //         currentPos.lng,
// //         store.latitude,
// //         store.longitude
// //       );
      
// //       const distanceInMeters = (distance * 1000).toFixed(0);
// //       console.log(`📏 ${store.name}: ${distanceInMeters}m away`);
      
// //       if (distance < 0.1) {
// //         foundNearby = true;
// //         if (!selectedStore || selectedStore.id !== store.id) {
// //           console.log(`🎯 AUTO-OPENING DASHBOARD: ${store.name} (${distanceInMeters}m)`);
// //           handleStoreSelect(store);
// //           recordVisit(store.id);
// //         }
// //       }
// //     });
    
// //     if (!foundNearby) {
// //       console.log('❌ No stores within 100m range');
// //     }
// //   };

// //   const fetchStoresAndDisplay = async (mapInstance, userPos) => {
// //     try {
// //       const response = await fetch(`${API_BASE_URL}/stores`);
// //       const allStores = await response.json();
// //       setStores(allStores);
// //       console.log(`✅ Loaded ${allStores.length} stores`);

// //       const nearbyResponse = await fetch(
// //         `${API_BASE_URL}/stores/nearby?lat=${userPos.lat}&lng=${userPos.lng}&radius=10`
// //       );
// //       const nearby = await nearbyResponse.json();
// //       setNearbyStores(nearby);

// //       displayStoreMarkers(mapInstance, allStores);
// //       setLoading(false);
// //     } catch (error) {
// //       console.error('Error fetching stores:', error);
// //       setLoading(false);
// //     }
// //   };

// //   const displayStoreMarkers = (mapInstance, storesToDisplay) => {
// //     markers.forEach(marker => marker.setMap(null));
// //     const newMarkers = [];

// //     storesToDisplay.forEach(store => {
// //       const markerColor = store.status === 'open' ? '#10b981' : '#ef4444';
// //       const svgMarker = `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32">
// //         <circle cx="16" cy="16" r="14" fill="${markerColor}" stroke="white" stroke-width="2"/>
// //         <text x="16" y="21" font-size="16" text-anchor="middle" fill="white" font-weight="bold">M</text>
// //       </svg>`;

// //       const marker = new window.google.maps.Marker({
// //         position: { lat: store.latitude, lng: store.longitude },
// //         map: mapInstance,
// //         title: store.name,
// //         icon: {
// //           url: 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svgMarker),
// //           scaledSize: new window.google.maps.Size(32, 32)
// //         }
// //       });

// //       marker.addListener('click', () => {
// //         handleStoreSelect(store);
// //       });

// //       newMarkers.push(marker);
// //     });

// //     setMarkers(newMarkers);
// //   };

// //   const handleStoreSelect = (store) => {
// //     console.log('📊 Opening dashboard for:', store.name);
// //     setSelectedStore(store);
// //     setViewMode('dashboard');
// //   };

// //   const calculateDistance = (lat1, lon1, lat2, lon2) => {
// //     const R = 6371;
// //     const dLat = (lat2 - lat1) * Math.PI / 180;
// //     const dLon = (lon2 - lon1) * Math.PI / 180;
// //     const a = 
// //       Math.sin(dLat/2) * Math.sin(dLat/2) +
// //       Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
// //       Math.sin(dLon/2) * Math.sin(dLon/2);
// //     const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
// //     return R * c;
// //   };

// //   const recordVisit = async (storeId) => {
// //     try {
// //       await fetch(`${API_BASE_URL}/stores/${storeId}/visit`, {
// //         method: 'POST'
// //       });
// //       console.log(`✅ Visit recorded for store ${storeId}`);
// //     } catch (error) {
// //       console.error('Error recording visit:', error);
// //     }
// //   };

// //   const formatCurrency = (amount) => {
// //     return new Intl.NumberFormat('en-IN', {
// //       style: 'currency',
// //       currency: 'INR',
// //       maximumFractionDigits: 0
// //     }).format(amount);
// //   };

// //   const toggleSimulationMode = () => {
// //     const newMode = !simulationMode;
// //     setSimulationMode(newMode);
// //     simulationModeRef.current = newMode;
    
// //     if (newMode) {
// //       console.log('🎮 SIMULATION MODE ENABLED - GPS updates will be ignored');
// //     } else {
// //       console.log('📍 GPS MODE ENABLED - Real location tracking active');
// //     }
// //   };

// //   return (
// //     <div style={{ 
// //       fontFamily: 'system-ui, -apple-system, sans-serif',
// //       height: '100vh',
// //       display: 'flex',
// //       flexDirection: 'column',
// //       background: '#f8fafc'
// //     }}>
// //       <header style={{
// //         background: 'linear-gradient(135deg, #0066cc 0%, #004d99 100%)',
// //         color: 'white',
// //         padding: '1rem 2rem',
// //         boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
// //       }}>
// //         <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
// //           <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
// //             <div style={{
// //               width: '48px',
// //               height: '48px',
// //               background: 'white',
// //               borderRadius: '12px',
// //               display: 'flex',
// //               alignItems: 'center',
// //               justifyContent: 'center',
// //               fontSize: '24px',
// //               fontWeight: 'bold',
// //               color: '#0066cc'
// //             }}>
// //               MD
// //             </div>
// //             <div>
// //               <h1 style={{ margin: 0, fontSize: '1.5rem', fontWeight: '600' }}>
// //                 Mother Dairy Store Locator
// //               </h1>
// //               <p style={{ margin: 0, fontSize: '0.875rem', opacity: 0.9 }}>
// //                 Store Executive Dashboard
// //               </p>
// //             </div>
// //           </div>
          
// //           <button
// //             onClick={toggleSimulationMode}
// //             style={{
// //               padding: '0.75rem 1.5rem',
// //               background: simulationMode ? '#10b981' : 'rgba(255,255,255,0.2)',
// //               color: 'white',
// //               border: '2px solid white',
// //               borderRadius: '8px',
// //               cursor: 'pointer',
// //               fontWeight: '600',
// //               fontSize: '0.875rem'
// //             }}
// //           >
// //             {simulationMode ? '🎮 Simulation ON' : '📍 GPS Mode'}
// //           </button>
// //         </div>
// //       </header>

// //       {locationError && (
// //         <div style={{
// //           background: '#fee2e2',
// //           color: '#991b1b',
// //           padding: '1rem 2rem',
// //           textAlign: 'center',
// //           fontSize: '0.875rem',
// //           fontWeight: '500',
// //           borderBottom: '2px solid #ef4444'
// //         }}>
// //           {locationError}
// //         </div>
// //       )}

// //       {userLocation && !locationError && (
// //         <div style={{
// //           background: simulationMode ? '#fef3c7' : '#dcfce7',
// //           color: simulationMode ? '#92400e' : '#166534',
// //           padding: '0.75rem 2rem',
// //           textAlign: 'center',
// //           fontSize: '0.875rem',
// //           fontWeight: '500',
// //           borderBottom: simulationMode ? '2px solid #f59e0b' : '2px solid #10b981'
// //         }}>
// //           {simulationMode ? '🎮 Simulation Mode - GPS BLOCKED - Use arrow controls' : '🟢 Real-time GPS tracking active'}
// //         </div>
// //       )}

// //       {simulationMode && userLocation && (
// //         <div style={{
// //           position: 'fixed',
// //           bottom: '2rem',
// //           right: '2rem',
// //           zIndex: 1000,
// //           background: 'white',
// //           borderRadius: '16px',
// //           padding: '1.5rem',
// //           boxShadow: '0 8px 24px rgba(0,0,0,0.15)',
// //           border: '2px solid #0066cc'
// //         }}>
// //           <div style={{ 
// //             textAlign: 'center', 
// //             marginBottom: '1rem',
// //             fontWeight: '600',
// //             color: '#1e293b',
// //             fontSize: '0.875rem'
// //           }}>
// //             Movement Controls
// //           </div>
// //           <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.5rem' }}>
// //             <div></div>
// //             <button
// //               onClick={() => moveLocation('up')}
// //               style={{
// //                 padding: '1rem',
// //                 background: '#0066cc',
// //                 color: 'white',
// //                 border: 'none',
// //                 borderRadius: '8px',
// //                 cursor: 'pointer',
// //                 display: 'flex',
// //                 alignItems: 'center',
// //                 justifyContent: 'center'
// //               }}
// //             >
// //               <ArrowUp size={24} />
// //             </button>
// //             <div></div>
            
// //             <button
// //               onClick={() => moveLocation('left')}
// //               style={{
// //                 padding: '1rem',
// //                 background: '#0066cc',
// //                 color: 'white',
// //                 border: 'none',
// //                 borderRadius: '8px',
// //                 cursor: 'pointer',
// //                 display: 'flex',
// //                 alignItems: 'center',
// //                 justifyContent: 'center'
// //               }}
// //             >
// //               <ArrowLeft size={24} />
// //             </button>
// //             <div style={{
// //               padding: '1rem',
// //               background: '#f1f5f9',
// //               borderRadius: '8px',
// //               display: 'flex',
// //               alignItems: 'center',
// //               justifyContent: 'center',
// //               fontSize: '0.75rem',
// //               color: '#64748b',
// //               fontWeight: '500'
// //             }}>
// //               ~10m
// //             </div>
// //             <button
// //               onClick={() => moveLocation('right')}
// //               style={{
// //                 padding: '1rem',
// //                 background: '#0066cc',
// //                 color: 'white',
// //                 border: 'none',
// //                 borderRadius: '8px',
// //                 cursor: 'pointer',
// //                 display: 'flex',
// //                 alignItems: 'center',
// //                 justifyContent: 'center'
// //               }}
// //             >
// //               <ArrowRight size={24} />
// //             </button>
            
// //             <div></div>
// //             <button
// //               onClick={() => moveLocation('down')}
// //               style={{
// //                 padding: '1rem',
// //                 background: '#0066cc',
// //                 color: 'white',
// //                 border: 'none',
// //                 borderRadius: '8px',
// //                 cursor: 'pointer',
// //                 display: 'flex',
// //                 alignItems: 'center',
// //                 justifyContent: 'center'
// //               }}
// //             >
// //               <ArrowDown size={24} />
// //             </button>
// //             <div></div>
// //           </div>
// //         </div>
// //       )}

// //       <div style={{ display: 'flex', flex: 1, overflow: 'hidden' }}>
// //         <aside style={{
// //           width: '320px',
// //           background: 'white',
// //           borderRight: '1px solid #e2e8f0',
// //           overflowY: 'auto',
// //           display: 'flex',
// //           flexDirection: 'column'
// //         }}>
// //           <div style={{ padding: '1.5rem' }}>
// //             <div style={{
// //               display: 'flex',
// //               gap: '0.5rem',
// //               marginBottom: '1.5rem'
// //             }}>
// //               <button
// //                 onClick={() => setViewMode('map')}
// //                 style={{
// //                   flex: 1,
// //                   padding: '0.75rem',
// //                   background: viewMode === 'map' ? '#0066cc' : '#f1f5f9',
// //                   color: viewMode === 'map' ? 'white' : '#475569',
// //                   border: 'none',
// //                   borderRadius: '8px',
// //                   cursor: 'pointer',
// //                   fontWeight: '500',
// //                   fontSize: '0.875rem'
// //                 }}
// //               >
// //                 <MapPin size={16} style={{ marginRight: '0.5rem', verticalAlign: 'middle' }} />
// //                 Map
// //               </button>
// //               <button
// //                 onClick={() => selectedStore && setViewMode('dashboard')}
// //                 disabled={!selectedStore}
// //                 style={{
// //                   flex: 1,
// //                   padding: '0.75rem',
// //                   background: viewMode === 'dashboard' ? '#0066cc' : '#f1f5f9',
// //                   color: viewMode === 'dashboard' ? 'white' : '#475569',
// //                   border: 'none',
// //                   borderRadius: '8px',
// //                   cursor: selectedStore ? 'pointer' : 'not-allowed',
// //                   fontWeight: '500',
// //                   fontSize: '0.875rem',
// //                   opacity: selectedStore ? 1 : 0.5
// //                 }}
// //               >
// //                 <TrendingUp size={16} style={{ marginRight: '0.5rem', verticalAlign: 'middle' }} />
// //                 KPIs
// //               </button>
// //             </div>

// //             <h3 style={{
// //               margin: '0 0 1rem 0',
// //               fontSize: '1rem',
// //               fontWeight: '600',
// //               color: '#1e293b',
// //               display: 'flex',
// //               alignItems: 'center',
// //               gap: '0.5rem'
// //             }}>
// //               <Navigation size={18} />
// //               Nearby ({nearbyStores.length})
// //             </h3>
// //           </div>

// //           <div style={{ flex: 1, overflowY: 'auto' }}>
// //             {loading ? (
// //               <div style={{ padding: '2rem', textAlign: 'center', color: '#64748b' }}>
// //                 Loading...
// //               </div>
// //             ) : nearbyStores.length === 0 ? (
// //               <div style={{ padding: '2rem', textAlign: 'center', color: '#64748b' }}>
// //                 No stores nearby
// //               </div>
// //             ) : (
// //               nearbyStores.map(store => (
// //                 <div
// //                   key={store.id}
// //                   onClick={() => handleStoreSelect(store)}
// //                   style={{
// //                     padding: '1rem 1.5rem',
// //                     borderBottom: '1px solid #f1f5f9',
// //                     cursor: 'pointer',
// //                     background: selectedStore?.id === store.id ? '#eff6ff' : 'transparent'
// //                   }}
// //                 >
// //                   <div style={{
// //                     display: 'flex',
// //                     justifyContent: 'space-between',
// //                     alignItems: 'flex-start',
// //                     marginBottom: '0.5rem'
// //                   }}>
// //                     <h4 style={{
// //                       margin: 0,
// //                       fontSize: '0.9rem',
// //                       fontWeight: '600',
// //                       color: '#1e293b'
// //                     }}>
// //                       {store.name}
// //                     </h4>
// //                     <span style={{
// //                       padding: '0.25rem 0.75rem',
// //                       borderRadius: '12px',
// //                       fontSize: '0.75rem',
// //                       fontWeight: '500',
// //                       background: store.status === 'open' ? '#dcfce7' : '#fee2e2',
// //                       color: store.status === 'open' ? '#166534' : '#991b1b'
// //                     }}>
// //                       {store.status === 'open' ? 'Open' : 'Closed'}
// //                     </span>
// //                   </div>
// //                   <p style={{
// //                     margin: '0 0 0.5rem 0',
// //                     fontSize: '0.8rem',
// //                     color: '#64748b'
// //                   }}>
// //                     {store.address}
// //                   </p>
// //                   <div style={{
// //                     display: 'flex',
// //                     justifyContent: 'space-between'
// //                   }}>
// //                     <span style={{
// //                       fontSize: '0.8rem',
// //                       color: '#0066cc',
// //                       fontWeight: '500'
// //                     }}>
// //                       {store.distance.toFixed(1)} km
// //                     </span>
// //                     <span style={{
// //                       fontSize: '0.75rem',
// //                       color: '#64748b'
// //                     }}>
// //                       {store.openingTime} - {store.closingTime}
// //                     </span>
// //                   </div>
// //                 </div>
// //               ))
// //             )}
// //           </div>
// //         </aside>

// //         <main style={{ flex: 1, position: 'relative', overflow: 'hidden' }}>
// //           <div 
// //             id="map" 
// //             style={{ 
// //               width: '100%', 
// //               height: '100%', 
// //               display: viewMode === 'map' ? 'block' : 'none' 
// //             }}
// //           ></div>

// //           {viewMode === 'dashboard' && selectedStore && (
// //             <div style={{
// //               height: '100%',
// //               overflowY: 'auto',
// //               padding: '2rem',
// //               background: '#f8fafc'
// //             }}>
// //               <div style={{
// //                 background: 'white',
// //                 borderRadius: '12px',
// //                 padding: '2rem',
// //                 marginBottom: '1.5rem',
// //                 boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
// //               }}>
// //                 <h2 style={{
// //                   margin: '0 0 0.5rem 0',
// //                   fontSize: '1.75rem',
// //                   fontWeight: '600',
// //                   color: '#1e293b'
// //                 }}>
// //                   {selectedStore.name}
// //                 </h2>
// //                 <p style={{
// //                   margin: 0,
// //                   color: '#64748b'
// //                 }}>
// //                   {selectedStore.address}
// //                 </p>
// //               </div>

// //               <div style={{
// //                 display: 'grid',
// //                 gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
// //                 gap: '1.5rem'
// //               }}>
// //                 <div style={{
// //                   background: 'linear-gradient(135deg, #0066cc 0%, #004d99 100%)',
// //                   color: 'white',
// //                   padding: '1.5rem',
// //                   borderRadius: '12px'
// //                 }}>
// //                   <div style={{ fontSize: '0.875rem', opacity: 0.9, marginBottom: '0.5rem' }}>Daily Sales</div>
// //                   <div style={{ fontSize: '2rem', fontWeight: '700' }}>
// //                     {formatCurrency(selectedStore.kpis.dailySales)}
// //                   </div>
// //                 </div>

// //                 <div style={{
// //                   background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
// //                   color: 'white',
// //                   padding: '1.5rem',
// //                   borderRadius: '12px'
// //                 }}>
// //                   <div style={{ fontSize: '0.875rem', opacity: 0.9, marginBottom: '0.5rem' }}>Monthly Sales</div>
// //                   <div style={{ fontSize: '2rem', fontWeight: '700' }}>
// //                     {formatCurrency(selectedStore.kpis.monthlySales)}
// //                   </div>
// //                 </div>

// //                 <div style={{
// //                   background: 'linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)',
// //                   color: 'white',
// //                   padding: '1.5rem',
// //                   borderRadius: '12px'
// //                 }}>
// //                   <div style={{ fontSize: '0.875rem', opacity: 0.9, marginBottom: '0.5rem' }}>Footfall</div>
// //                   <div style={{ fontSize: '2rem', fontWeight: '700' }}>
// //                     {selectedStore.kpis.footfall}
// //                   </div>
// //                 </div>

// //                 <div style={{
// //                   background: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
// //                   color: 'white',
// //                   padding: '1.5rem',
// //                   borderRadius: '12px'
// //                 }}>
// //                   <div style={{ fontSize: '0.875rem', opacity: 0.9, marginBottom: '0.5rem' }}>Avg Ticket</div>
// //                   <div style={{ fontSize: '2rem', fontWeight: '700' }}>
// //                     {formatCurrency(selectedStore.kpis.averageTicketSize)}
// //                   </div>
// //                 </div>
// //               </div>
// //             </div>
// //           )}
// //         </main>
// //       </div>
// //     </div>
// //   );
// // };

// // export default App;

// import React, { useState, useEffect, useRef } from 'react';
// import { MapPin, Navigation, TrendingUp, Users, DollarSign, Package, Star, Clock, Phone, Calendar, ArrowUp, ArrowDown, ArrowLeft, ArrowRight } from 'lucide-react';

// // const API_BASE_URL = 'http://192.168.1.11:3001';
// const API_BASE_URL = 'https://ariose-metagnathous-kiara.ngrok-free.dev/api';
// const GOOGLE_MAPS_API_KEY = 'AIzaSyBiXsMRxc7fLffJBQTzDhaTTBSxHux-Ygk';

// const App = () => {
//   const [stores, setStores] = useState([]);
//   const [nearbyStores, setNearbyStores] = useState([]);
//   const [selectedStore, setSelectedStore] = useState(null);
//   const [userLocation, setUserLocation] = useState(null);
//   const [map, setMap] = useState(null);
//   const [markers, setMarkers] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [viewMode, setViewMode] = useState('map');
//   const [locationError, setLocationError] = useState(null);
//   const [userMarker, setUserMarker] = useState(null);
//   const [simulationMode, setSimulationMode] = useState(false);
//   const [stepSize, setStepSize] = useState(10);
  
//   const watchIdRef = useRef(null);
//   const simulationModeRef = useRef(false);

//   useEffect(() => {
//     simulationModeRef.current = simulationMode;
//   }, [simulationMode]);

//   useEffect(() => {
//     const script = document.createElement('script');
//     script.src = `https://maps.googleapis.com/maps/api/js?key=${GOOGLE_MAPS_API_KEY}`;
//     script.async = true;
//     script.onload = () => {
//       initMap();
//     };
//     document.head.appendChild(script);

//     return () => {
//       if (document.head.contains(script)) {
//         document.head.removeChild(script);
//       }
//       if (watchIdRef.current !== null) {
//         navigator.geolocation.clearWatch(watchIdRef.current);
//       }
//     };
//   }, []);

//   const initMap = () => {
//     console.log('Initializing map and requesting location...');
//     setLoading(true);

//     if (!navigator.geolocation) {
//       console.error('Geolocation is not supported by your browser');
//       setLocationError('Geolocation is not supported by your browser. Please use a modern browser with GPS support.');
//       setLoading(false);
//       return;
//     }

//     navigator.geolocation.getCurrentPosition(
//       (position) => {
//         console.log('Initial location obtained:', position.coords);
//         const userPos = {
//           lat: position.coords.latitude,
//           lng: position.coords.longitude
//         };
//         setUserLocation(userPos);
//         setLocationError(null);

//         const mapInstance = new window.google.maps.Map(document.getElementById('map'), {
//           center: userPos,
//           zoom: 15,
//           styles: [
//             {
//               featureType: 'poi',
//               elementType: 'labels',
//               stylers: [{ visibility: 'off' }]
//             }
//           ]
//         });

//         const marker = new window.google.maps.Marker({
//           position: userPos,
//           map: mapInstance,
//           icon: {
//             path: window.google.maps.SymbolPath.CIRCLE,
//             scale: 12,
//             fillColor: '#4285F4',
//             fillOpacity: 1,
//             strokeColor: '#ffffff',
//             strokeWeight: 4
//           },
//           title: 'Your Location',
//           zIndex: 1000
//         });
//         setUserMarker(marker);

//         setMap(mapInstance);
//         fetchStoresAndDisplay(mapInstance, userPos);
//         startLocationTracking(mapInstance, marker);
//       },
//       (error) => {
//         console.error('Geolocation error:', error.code, error.message);
//         let errorMsg = '';
//         switch(error.code) {
//           case error.PERMISSION_DENIED:
//             errorMsg = '❌ Location permission denied. Please enable location access in your browser settings and reload the page.';
//             break;
//           case error.POSITION_UNAVAILABLE:
//             errorMsg = '❌ Location information is unavailable. Please check your device GPS settings.';
//             break;
//           case error.TIMEOUT:
//             errorMsg = '❌ Location request timed out. Please check your internet connection.';
//             break;
//           default:
//             errorMsg = '❌ An unknown error occurred while getting your location.';
//         }
//         setLocationError(errorMsg);
//         setLoading(false);
//       },
//       {
//         enableHighAccuracy: true,
//         timeout: 15000,
//         maximumAge: 0
//       }
//     );
//   };

//   const startLocationTracking = (mapInstance, marker) => {
//     console.log('Starting real-time GPS tracking...');
    
//     const id = navigator.geolocation.watchPosition(
//       (position) => {
//         if (simulationModeRef.current) {
//           console.log('🎮 GPS update BLOCKED - Simulation mode active');
//           return;
//         }
        
//         const newPos = {
//           lat: position.coords.latitude,
//           lng: position.coords.longitude
//         };
        
//         console.log('📍 GPS Location updated:', newPos);
//         setUserLocation(newPos);
//         marker.setPosition(newPos);
//         mapInstance.setCenter(newPos);
//         checkNearbyStoresAndUpdate(newPos);
//       },
//       (error) => {
//         console.error('Tracking error:', error.message);
//       },
//       {
//         enableHighAccuracy: true,
//         timeout: 10000,
//         maximumAge: 0
//       }
//     );
    
//     watchIdRef.current = id;
//     console.log('GPS tracking started with ID:', id);
//   };

//   const moveLocation = (direction) => {
//     if (!userLocation) return;

//     // Convert meters to approximate degrees (1 degree ≈ 111,000 meters at equator)
//     const step = stepSize / 111000;
//     let newLat = userLocation.lat;
//     let newLng = userLocation.lng;

//     switch(direction) {
//       case 'up':
//         newLat += step;
//         break;
//       case 'down':
//         newLat -= step;
//         break;
//       case 'left':
//         newLng -= step;
//         break;
//       case 'right':
//         newLng += step;
//         break;
//       default:
//         return;
//     }

//     const newPos = { lat: newLat, lng: newLng };
//     console.log(`🎮 Moved ${stepSize}m ${direction} to:`, newPos);
//     setUserLocation(newPos);
    
//     if (userMarker) {
//       userMarker.setPosition(newPos);
//     }
//     if (map) {
//       map.panTo(newPos);
//     }
    
//     checkNearbyStoresAndUpdate(newPos);
//   };

//   const checkNearbyStoresAndUpdate = async (currentPos) => {
//     if (stores.length === 0) {
//       console.log('⏳ No stores loaded yet');
//       return;
//     }
    
//     console.log('🔍 Checking stores from position:', currentPos);
    
//     // Update nearby stores list
//     try {
//       const nearbyResponse = await fetch(
//         `${API_BASE_URL}/stores/nearby?lat=${currentPos.lat}&lng=${currentPos.lng}&radius=10`
//       );
//       const nearby = await nearbyResponse.json();
//       setNearbyStores(nearby);
//       console.log(`📍 Found ${nearby.length} nearby stores`);
//     } catch (error) {
//       console.error('Error updating nearby stores:', error);
//     }
    
//     // Check for auto-opening - check ALL stores, not just nearby
//     let foundNearby = false;
//     let closestDistance = Infinity;
//     let closestStore = null;
    
//     stores.forEach(store => {
//       const distance = calculateDistance(
//         currentPos.lat,
//         currentPos.lng,
//         store.latitude,
//         store.longitude
//       );
      
//       const distanceInMeters = (distance * 1000).toFixed(0);
      
//       if (distance < closestDistance) {
//         closestDistance = distance;
//         closestStore = store;
//       }
      
//       // Show distance for all stores
//       if (distanceInMeters < 500) {
//         console.log(`📏 ${store.name}: ${distanceInMeters}m away`);
//       }
      
//       // Check if within 100m (0.1 km)
//       if (distance < 0.2) {
//         foundNearby = true;
//         console.log(`🎯 WITHIN 100m: ${store.name} (${distanceInMeters}m)`);
        
//         // Open dashboard if not already open for this store
//         if (!selectedStore || selectedStore.id !== store.id) {
//           console.log(`🚀 AUTO-OPENING DASHBOARD: ${store.name}`);
//           handleStoreSelect(store);
//           recordVisit(store.id);
//         } else {
//           console.log(`✅ Dashboard already open for ${store.name}`);
//         }
//       }
//     });
    
//     if (!foundNearby && closestStore) {
//       const closestDistanceM = (closestDistance * 1000).toFixed(0);
//       console.log(`📍 Closest store: ${closestStore.name} (${closestDistanceM}m away)`);
//     }
//   };

//   const fetchStoresAndDisplay = async (mapInstance, userPos) => {
//     try {
//       const response = await fetch(`${API_BASE_URL}/stores`);
//       const allStores = await response.json();
//       setStores(allStores);
//       console.log(`✅ Loaded ${allStores.length} stores`);

//       const nearbyResponse = await fetch(
//         `${API_BASE_URL}/stores/nearby?lat=${userPos.lat}&lng=${userPos.lng}&radius=10`
//       );
//       const nearby = await nearbyResponse.json();
//       setNearbyStores(nearby);

//       displayStoreMarkers(mapInstance, allStores);
//       setLoading(false);
//     } catch (error) {
//       console.error('Error fetching stores:', error);
//       setLoading(false);
//     }
//   };

//   const displayStoreMarkers = (mapInstance, storesToDisplay) => {
//     markers.forEach(marker => marker.setMap(null));
//     const newMarkers = [];

//     storesToDisplay.forEach(store => {
//       const markerColor = store.status === 'open' ? '#10b981' : '#ef4444';
//       const svgMarker = `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32">
//         <circle cx="16" cy="16" r="14" fill="${markerColor}" stroke="white" stroke-width="2"/>
//         <text x="16" y="21" font-size="16" text-anchor="middle" fill="white" font-weight="bold">M</text>
//       </svg>`;

//       const marker = new window.google.maps.Marker({
//         position: { lat: store.latitude, lng: store.longitude },
//         map: mapInstance,
//         title: store.name,
//         icon: {
//           url: 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svgMarker),
//           scaledSize: new window.google.maps.Size(32, 32)
//         }
//       });

//       marker.addListener('click', () => {
//         handleStoreSelect(store);
//       });

//       newMarkers.push(marker);
//     });

//     setMarkers(newMarkers);
//   };

//   const handleStoreSelect = (store) => {
//     console.log('📊 Opening dashboard for:', store.name);
//     setSelectedStore(store);
//     setViewMode('dashboard');
//   };

//   const calculateDistance = (lat1, lon1, lat2, lon2) => {
//     const R = 6371;
//     const dLat = (lat2 - lat1) * Math.PI / 180;
//     const dLon = (lon2 - lon1) * Math.PI / 180;
//     const a = 
//       Math.sin(dLat/2) * Math.sin(dLat/2) +
//       Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
//       Math.sin(dLon/2) * Math.sin(dLon/2);
//     const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
//     return R * c;
//   };

//   const recordVisit = async (storeId) => {
//     try {
//       await fetch(`${API_BASE_URL}/stores/${storeId}/visit`, {
//         method: 'POST'
//       });
//       console.log(`✅ Visit recorded for store ${storeId}`);
//     } catch (error) {
//       console.error('Error recording visit:', error);
//     }
//   };

//   const formatCurrency = (amount) => {
//     return new Intl.NumberFormat('en-IN', {
//       style: 'currency',
//       currency: 'INR',
//       maximumFractionDigits: 0
//     }).format(amount);
//   };

//   const toggleSimulationMode = () => {
//     const newMode = !simulationMode;
//     setSimulationMode(newMode);
//     simulationModeRef.current = newMode;
    
//     if (newMode) {
//       console.log('🎮 SIMULATION MODE ENABLED - GPS updates will be ignored');
//     } else {
//       console.log('📍 GPS MODE ENABLED - Real location tracking active');
//     }
//   };

//   return (
//     <div style={{ 
//       fontFamily: 'system-ui, -apple-system, sans-serif',
//       height: '100vh',
//       display: 'flex',
//       flexDirection: 'column',
//       background: '#f8fafc'
//     }}>
//       <header style={{
//         background: 'linear-gradient(135deg, #0066cc 0%, #004d99 100%)',
//         color: 'white',
//         padding: '1rem 2rem',
//         boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
//       }}>
//         <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
//           <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
//             <div style={{
//               width: '48px',
//               height: '48px',
//               background: 'white',
//               borderRadius: '12px',
//               display: 'flex',
//               alignItems: 'center',
//               justifyContent: 'center',
//               fontSize: '24px',
//               fontWeight: 'bold',
//               color: '#0066cc'
//             }}>
//               MD
//             </div>
//             <div>
//               <h1 style={{ margin: 0, fontSize: '1.5rem', fontWeight: '600' }}>
//                 Mother Dairy Store Locator
//               </h1>
//               <p style={{ margin: 0, fontSize: '0.875rem', opacity: 0.9 }}>
//                 Store Executive Dashboard
//               </p>
//             </div>
//           </div>
          
//           <button
//             onClick={toggleSimulationMode}
//             style={{
//               padding: '0.75rem 1.5rem',
//               background: simulationMode ? '#10b981' : 'rgba(255,255,255,0.2)',
//               color: 'white',
//               border: '2px solid white',
//               borderRadius: '8px',
//               cursor: 'pointer',
//               fontWeight: '600',
//               fontSize: '0.875rem'
//             }}
//           >
//             {simulationMode ? '🎮 Simulation ON' : '📍 GPS Mode'}
//           </button>
//         </div>
//       </header>

//       {locationError && (
//         <div style={{
//           background: '#fee2e2',
//           color: '#991b1b',
//           padding: '1rem 2rem',
//           textAlign: 'center',
//           fontSize: '0.875rem',
//           fontWeight: '500',
//           borderBottom: '2px solid #ef4444'
//         }}>
//           {locationError}
//         </div>
//       )}

//       {userLocation && !locationError && (
//         <div style={{
//           background: simulationMode ? '#fef3c7' : '#dcfce7',
//           color: simulationMode ? '#92400e' : '#166534',
//           padding: '0.75rem 2rem',
//           textAlign: 'center',
//           fontSize: '0.875rem',
//           fontWeight: '500',
//           borderBottom: simulationMode ? '2px solid #f59e0b' : '2px solid #10b981'
//         }}>
//           {simulationMode ? '🎮 Simulation Mode - GPS BLOCKED - Use arrow controls' : '🟢 Real-time GPS tracking active'}
//         </div>
//       )}

//       {simulationMode && userLocation && (
//         <div style={{
//           position: 'fixed',
//           bottom: '2rem',
//           right: '2rem',
//           zIndex: 1000,
//           background: 'white',
//           borderRadius: '16px',
//           padding: '1.5rem',
//           boxShadow: '0 8px 24px rgba(0,0,0,0.15)',
//           border: '2px solid #0066cc'
//         }}>
//           <div style={{ 
//             textAlign: 'center', 
//             marginBottom: '1rem',
//             fontWeight: '600',
//             color: '#1e293b',
//             fontSize: '0.875rem'
//           }}>
//             Movement Controls
//           </div>
          
//           {/* Step Size Selector */}
//           <div style={{
//             marginBottom: '1rem',
//             padding: '0.75rem',
//             background: '#f1f5f9',
//             borderRadius: '8px'
//           }}>
//             <label style={{
//               display: 'block',
//               fontSize: '0.75rem',
//               color: '#64748b',
//               marginBottom: '0.5rem',
//               fontWeight: '500'
//             }}>
//               Step Size: {stepSize}m
//             </label>
//             <input
//               type="range"
//               min="1"
//               max="1000"
//               value={stepSize}
//               onChange={(e) => setStepSize(parseInt(e.target.value))}
//               style={{
//                 width: '100%',
//                 cursor: 'pointer'
//               }}
//             />
//             <div style={{
//               display: 'flex',
//               justifyContent: 'space-between',
//               fontSize: '0.7rem',
//               color: '#94a3b8',
//               marginTop: '0.25rem'
//             }}>
//               <span>1m</span>
//               <span>1000m</span>
//             </div>
//           </div>

//           <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.5rem' }}>
//             <div></div>
//             <button
//               onClick={() => moveLocation('up')}
//               style={{
//                 padding: '1rem',
//                 background: '#0066cc',
//                 color: 'white',
//                 border: 'none',
//                 borderRadius: '8px',
//                 cursor: 'pointer',
//                 display: 'flex',
//                 alignItems: 'center',
//                 justifyContent: 'center'
//               }}
//             >
//               <ArrowUp size={24} />
//             </button>
//             <div></div>
            
//             <button
//               onClick={() => moveLocation('left')}
//               style={{
//                 padding: '1rem',
//                 background: '#0066cc',
//                 color: 'white',
//                 border: 'none',
//                 borderRadius: '8px',
//                 cursor: 'pointer',
//                 display: 'flex',
//                 alignItems: 'center',
//                 justifyContent: 'center'
//               }}
//             >
//               <ArrowLeft size={24} />
//             </button>
//             <div style={{
//               padding: '1rem',
//               background: '#f1f5f9',
//               borderRadius: '8px',
//               display: 'flex',
//               alignItems: 'center',
//               justifyContent: 'center',
//               fontSize: '0.7rem',
//               color: '#64748b',
//               fontWeight: '600',
//               textAlign: 'center'
//             }}>
//               {stepSize}m<br/>per step
//             </div>
//             <button
//               onClick={() => moveLocation('right')}
//               style={{
//                 padding: '1rem',
//                 background: '#0066cc',
//                 color: 'white',
//                 border: 'none',
//                 borderRadius: '8px',
//                 cursor: 'pointer',
//                 display: 'flex',
//                 alignItems: 'center',
//                 justifyContent: 'center'
//               }}
//             >
//               <ArrowRight size={24} />
//             </button>
            
//             <div></div>
//             <button
//               onClick={() => moveLocation('down')}
//               style={{
//                 padding: '1rem',
//                 background: '#0066cc',
//                 color: 'white',
//                 border: 'none',
//                 borderRadius: '8px',
//                 cursor: 'pointer',
//                 display: 'flex',
//                 alignItems: 'center',
//                 justifyContent: 'center'
//               }}
//             >
//               <ArrowDown size={24} />
//             </button>
//             <div></div>
//           </div>
//         </div>
//       )}

//       <div style={{ display: 'flex', flex: 1, overflow: 'hidden' }}>
//         <aside style={{
//           width: '320px',
//           background: 'white',
//           borderRight: '1px solid #e2e8f0',
//           overflowY: 'auto',
//           display: 'flex',
//           flexDirection: 'column'
//         }}>
//           <div style={{ padding: '1.5rem' }}>
//             <div style={{
//               display: 'flex',
//               gap: '0.5rem',
//               marginBottom: '1.5rem'
//             }}>
//               <button
//                 onClick={() => setViewMode('map')}
//                 style={{
//                   flex: 1,
//                   padding: '0.75rem',
//                   background: viewMode === 'map' ? '#0066cc' : '#f1f5f9',
//                   color: viewMode === 'map' ? 'white' : '#475569',
//                   border: 'none',
//                   borderRadius: '8px',
//                   cursor: 'pointer',
//                   fontWeight: '500',
//                   fontSize: '0.875rem'
//                 }}
//               >
//                 <MapPin size={16} style={{ marginRight: '0.5rem', verticalAlign: 'middle' }} />
//                 Map
//               </button>
//               <button
//                 onClick={() => selectedStore && setViewMode('dashboard')}
//                 disabled={!selectedStore}
//                 style={{
//                   flex: 1,
//                   padding: '0.75rem',
//                   background: viewMode === 'dashboard' ? '#0066cc' : '#f1f5f9',
//                   color: viewMode === 'dashboard' ? 'white' : '#475569',
//                   border: 'none',
//                   borderRadius: '8px',
//                   cursor: selectedStore ? 'pointer' : 'not-allowed',
//                   fontWeight: '500',
//                   fontSize: '0.875rem',
//                   opacity: selectedStore ? 1 : 0.5
//                 }}
//               >
//                 <TrendingUp size={16} style={{ marginRight: '0.5rem', verticalAlign: 'middle' }} />
//                 KPIs
//               </button>
//             </div>

//             <h3 style={{
//               margin: '0 0 1rem 0',
//               fontSize: '1rem',
//               fontWeight: '600',
//               color: '#1e293b',
//               display: 'flex',
//               alignItems: 'center',
//               gap: '0.5rem'
//             }}>
//               <Navigation size={18} />
//               Nearby ({nearbyStores.length})
//             </h3>
//           </div>

//           <div style={{ flex: 1, overflowY: 'auto' }}>
//             {loading ? (
//               <div style={{ padding: '2rem', textAlign: 'center', color: '#64748b' }}>
//                 Loading...
//               </div>
//             ) : nearbyStores.length === 0 ? (
//               <div style={{ padding: '2rem', textAlign: 'center', color: '#64748b' }}>
//                 No stores nearby
//               </div>
//             ) : (
//               nearbyStores.map(store => (
//                 <div
//                   key={store.id}
//                   onClick={() => handleStoreSelect(store)}
//                   style={{
//                     padding: '1rem 1.5rem',
//                     borderBottom: '1px solid #f1f5f9',
//                     cursor: 'pointer',
//                     background: selectedStore?.id === store.id ? '#eff6ff' : 'transparent'
//                   }}
//                 >
//                   <div style={{
//                     display: 'flex',
//                     justifyContent: 'space-between',
//                     alignItems: 'flex-start',
//                     marginBottom: '0.5rem'
//                   }}>
//                     <h4 style={{
//                       margin: 0,
//                       fontSize: '0.9rem',
//                       fontWeight: '600',
//                       color: '#1e293b'
//                     }}>
//                       {store.name}
//                     </h4>
//                     <span style={{
//                       padding: '0.25rem 0.75rem',
//                       borderRadius: '12px',
//                       fontSize: '0.75rem',
//                       fontWeight: '500',
//                       background: store.status === 'open' ? '#dcfce7' : '#fee2e2',
//                       color: store.status === 'open' ? '#166534' : '#991b1b'
//                     }}>
//                       {store.status === 'open' ? 'Open' : 'Closed'}
//                     </span>
//                   </div>
//                   <p style={{
//                     margin: '0 0 0.5rem 0',
//                     fontSize: '0.8rem',
//                     color: '#64748b'
//                   }}>
//                     {store.address}
//                   </p>
//                   <div style={{
//                     display: 'flex',
//                     justifyContent: 'space-between'
//                   }}>
//                     <span style={{
//                       fontSize: '0.8rem',
//                       color: '#0066cc',
//                       fontWeight: '500'
//                     }}>
//                       {store.distance.toFixed(1)} km
//                     </span>
//                     <span style={{
//                       fontSize: '0.75rem',
//                       color: '#64748b'
//                     }}>
//                       {store.openingTime} - {store.closingTime}
//                     </span>
//                   </div>
//                 </div>
//               ))
//             )}
//           </div>
//         </aside>

//         <main style={{ flex: 1, position: 'relative', overflow: 'hidden' }}>
//           <div 
//             id="map" 
//             style={{ 
//               width: '100%', 
//               height: '100%', 
//               display: viewMode === 'map' ? 'block' : 'none' 
//             }}
//           ></div>

//           {viewMode === 'dashboard' && selectedStore && (
//             <div style={{
//               height: '100%',
//               overflowY: 'auto',
//               padding: '2rem',
//               background: '#f8fafc'
//             }}>
//               <div style={{
//                 background: 'white',
//                 borderRadius: '12px',
//                 padding: '2rem',
//                 marginBottom: '1.5rem',
//                 boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
//               }}>
//                 <h2 style={{
//                   margin: '0 0 0.5rem 0',
//                   fontSize: '1.75rem',
//                   fontWeight: '600',
//                   color: '#1e293b'
//                 }}>
//                   {selectedStore.name}
//                 </h2>
//                 <p style={{
//                   margin: 0,
//                   color: '#64748b'
//                 }}>
//                   {selectedStore.address}
//                 </p>
//               </div>

//               <div style={{
//                 display: 'grid',
//                 gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
//                 gap: '1.5rem'
//               }}>
//                 <div style={{
//                   background: 'linear-gradient(135deg, #0066cc 0%, #004d99 100%)',
//                   color: 'white',
//                   padding: '1.5rem',
//                   borderRadius: '12px'
//                 }}>
//                   <div style={{ fontSize: '0.875rem', opacity: 0.9, marginBottom: '0.5rem' }}>Daily Sales</div>
//                   <div style={{ fontSize: '2rem', fontWeight: '700' }}>
//                     {formatCurrency(selectedStore.kpis.dailySales)}
//                   </div>
//                 </div>

//                 <div style={{
//                   background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
//                   color: 'white',
//                   padding: '1.5rem',
//                   borderRadius: '12px'
//                 }}>
//                   <div style={{ fontSize: '0.875rem', opacity: 0.9, marginBottom: '0.5rem' }}>Monthly Sales</div>
//                   <div style={{ fontSize: '2rem', fontWeight: '700' }}>
//                     {formatCurrency(selectedStore.kpis.monthlySales)}
//                   </div>
//                 </div>

//                 <div style={{
//                   background: 'linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)',
//                   color: 'white',
//                   padding: '1.5rem',
//                   borderRadius: '12px'
//                 }}>
//                   <div style={{ fontSize: '0.875rem', opacity: 0.9, marginBottom: '0.5rem' }}>Footfall</div>
//                   <div style={{ fontSize: '2rem', fontWeight: '700' }}>
//                     {selectedStore.kpis.footfall}
//                   </div>
//                 </div>

//                 <div style={{
//                   background: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
//                   color: 'white',
//                   padding: '1.5rem',
//                   borderRadius: '12px'
//                 }}>
//                   <div style={{ fontSize: '0.875rem', opacity: 0.9, marginBottom: '0.5rem' }}>Avg Ticket</div>
//                   <div style={{ fontSize: '2rem', fontWeight: '700' }}>
//                     {formatCurrency(selectedStore.kpis.averageTicketSize)}
//                   </div>
//                 </div>
//               </div>
//             </div>
//           )}
//         </main>
//       </div>
//     </div>
//   );
// };

// export default App;
import React, { useState, useEffect, useRef } from 'react';
import { MapPin, Navigation, TrendingUp, Users, DollarSign, Package, Star, Clock, Phone, Calendar, ArrowUp, ArrowDown, ArrowLeft, ArrowRight } from 'lucide-react';

// const API_BASE_URL = 'https://ariose-metagnathous-kiara.ngrok-free.dev/api';
// const API_BASE_URL = 'https://ariose-metagnathous-kiara.ngrok-free.dev/api';
const API_BASE_URL = 'http://localhost:3001/api';
const GOOGLE_MAPS_API_KEY = 'AIzaSyBiXsMRxc7fLffJBQTzDhaTTBSxHux-Ygk';

const App = () => {
  const [stores, setStores] = useState([]);
  const [nearbyStores, setNearbyStores] = useState([]);
  const [selectedStore, setSelectedStore] = useState(null);
  const [userLocation, setUserLocation] = useState(null);
  const [map, setMap] = useState(null);
  const [markers, setMarkers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState('map');
  const [locationError, setLocationError] = useState(null);
  const [userMarker, setUserMarker] = useState(null);
  const [simulationMode, setSimulationMode] = useState(false);
  const [stepSize, setStepSize] = useState(10);
  
  const watchIdRef = useRef(null);
  const simulationModeRef = useRef(false);

  useEffect(() => {
    simulationModeRef.current = simulationMode;
  }, [simulationMode]);

  useEffect(() => {
    const script = document.createElement('script');
    script.src = `https://maps.googleapis.com/maps/api/js?key=${GOOGLE_MAPS_API_KEY}`;
    script.async = true;
    script.onload = () => {
      initMap();
    };
    document.head.appendChild(script);

    return () => {
      if (document.head.contains(script)) {
        document.head.removeChild(script);
      }
      if (watchIdRef.current !== null) {
        navigator.geolocation.clearWatch(watchIdRef.current);
      }
    };
  }, []);

  const initMap = () => {
    console.log('Initializing map and requesting location...');
    setLoading(true);

    if (!navigator.geolocation) {
      console.error('Geolocation is not supported by your browser');
      setLocationError('Geolocation is not supported by your browser. Please use a modern browser with GPS support.');
      setLoading(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        console.log('Initial location obtained:', position.coords);
        const userPos = {
          lat: position.coords.latitude,
          lng: position.coords.longitude
        };
        setUserLocation(userPos);
        setLocationError(null);

        const mapInstance = new window.google.maps.Map(document.getElementById('map'), {
          center: userPos,
          zoom: 15,
          styles: [
            {
              featureType: 'poi',
              elementType: 'labels',
              stylers: [{ visibility: 'off' }]
            }
          ]
        });

        const marker = new window.google.maps.Marker({
          position: userPos,
          map: mapInstance,
          icon: {
            path: window.google.maps.SymbolPath.CIRCLE,
            scale: 12,
            fillColor: '#4285F4',
            fillOpacity: 1,
            strokeColor: '#ffffff',
            strokeWeight: 4
          },
          title: 'Your Location',
          zIndex: 1000
        });
        setUserMarker(marker);

        setMap(mapInstance);
        fetchStoresAndDisplay(mapInstance, userPos);
        startLocationTracking(mapInstance, marker);
      },
      (error) => {
        console.error('Geolocation error:', error.code, error.message);
        let errorMsg = '';
        switch(error.code) {
          case error.PERMISSION_DENIED:
            errorMsg = '❌ Location permission denied. Please enable location access in your browser settings and reload the page.';
            break;
          case error.POSITION_UNAVAILABLE:
            errorMsg = '❌ Location information is unavailable. Please check your device GPS settings.';
            break;
          case error.TIMEOUT:
            errorMsg = '❌ Location request timed out. Please check your internet connection.';
            break;
          default:
            errorMsg = '❌ An unknown error occurred while getting your location.';
        }
        setLocationError(errorMsg);
        setLoading(false);
      },
      {
        enableHighAccuracy: true,
        timeout: 15000,
        maximumAge: 0
      }
    );
  };

  const startLocationTracking = (mapInstance, marker) => {
    console.log('Starting real-time GPS tracking...');
    
    const id = navigator.geolocation.watchPosition(
      (position) => {
        if (simulationModeRef.current) {
          console.log('🎮 GPS update BLOCKED - Simulation mode active');
          return;
        }
        
        const newPos = {
          lat: position.coords.latitude,
          lng: position.coords.longitude
        };
        
        console.log('📍 GPS Location updated:', newPos);
        setUserLocation(newPos);
        marker.setPosition(newPos);
        mapInstance.setCenter(newPos);
        checkNearbyStoresAndUpdate(newPos);
      },
      (error) => {
        console.error('Tracking error:', error.message);
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0
      }
    );
    
    watchIdRef.current = id;
    console.log('GPS tracking started with ID:', id);
  };

  const moveLocation = (direction) => {
    if (!userLocation) return;

    // Convert meters to approximate degrees (1 degree ≈ 111,000 meters at equator)
    const step = stepSize / 111000;
    let newLat = userLocation.lat;
    let newLng = userLocation.lng;

    switch(direction) {
      case 'up':
        newLat += step;
        break;
      case 'down':
        newLat -= step;
        break;
      case 'left':
        newLng -= step;
        break;
      case 'right':
        newLng += step;
        break;
      default:
        return;
    }

    const newPos = { lat: newLat, lng: newLng };
    console.log(`🎮 Moved ${stepSize}m ${direction} to:`, newPos);
    setUserLocation(newPos);
    
    if (userMarker) {
      userMarker.setPosition(newPos);
    }
    if (map) {
      map.panTo(newPos);
    }
    
    checkNearbyStoresAndUpdate(newPos);
  };

  const checkNearbyStoresAndUpdate = async (currentPos) => {
    if (stores.length === 0) {
      console.log('⏳ No stores loaded yet');
      return;
    }
    
    console.log('🔍 Checking stores from position:', currentPos);
    
    // Update nearby stores list
    try {
      const nearbyResponse = await fetch(
        `${API_BASE_URL}/stores/nearby?lat=${currentPos.lat}&lng=${currentPos.lng}&radius=10`
      );
      const nearby = await nearbyResponse.json();
      setNearbyStores(nearby);
      console.log(`📍 Found ${nearby.length} nearby stores`);
    } catch (error) {
      console.error('Error updating nearby stores:', error);
    }
    
    // Check for auto-opening - check ALL stores, not just nearby
    let foundNearby = false;
    let closestDistance = Infinity;
    let closestStore = null;
    
    stores.forEach(store => {
      const distance = calculateDistance(
        currentPos.lat,
        currentPos.lng,
        store.latitude,
        store.longitude
      );
      
      const distanceInMeters = (distance * 1000).toFixed(0);
      
      if (distance < closestDistance) {
        closestDistance = distance;
        closestStore = store;
      }
      
      // Show distance for all stores
      if (distanceInMeters < 500) {
        console.log(`📏 ${store.name}: ${distanceInMeters}m away`);
      }
      
      // Check if within 100m (0.1 km)
      console.log("distance is :"+ distance)
      if (distance < 0.01) {
        foundNearby = true;
        console.log(`🎯 WITHIN 100m: ${store.name} (${distanceInMeters}m)`);
        
        // Open dashboard if not already open for this store
        if (!selectedStore || selectedStore.id !== store.id) {
          console.log(`🚀 AUTO-OPENING DASHBOARD: ${store.name}`);
          handleStoreSelect(store);
          recordVisit(store.id);
        } else {
          console.log(`✅ Dashboard already open for ${store.name}`);
        }
      }
    });
    
    if (!foundNearby && closestStore) {
      const closestDistanceM = (closestDistance * 1000).toFixed(0);
      console.log(`📍 Closest store: ${closestStore.name} (${closestDistanceM}m away)`);
    }
  };

  const fetchStoresAndDisplay = async (mapInstance, userPos) => {
    try {
      const response = await fetch(`${API_BASE_URL}/stores`);
      const allStores = await response.json();
      setStores(allStores);
      console.log(`✅ Loaded ${allStores.length} stores`);

      const nearbyResponse = await fetch(
        `${API_BASE_URL}/stores/nearby?lat=${userPos.lat}&lng=${userPos.lng}&radius=10`
      );
      const nearby = await nearbyResponse.json();
      setNearbyStores(nearby);

      displayStoreMarkers(mapInstance, allStores);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching stores:', error);
      setLoading(false);
    }
  };

  const displayStoreMarkers = (mapInstance, storesToDisplay) => {
    markers.forEach(marker => marker.setMap(null));
    const newMarkers = [];

    storesToDisplay.forEach(store => {
      const markerColor = store.status === 'open' ? '#10b981' : '#ef4444';
      const svgMarker = `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32">
        <circle cx="16" cy="16" r="14" fill="${markerColor}" stroke="white" stroke-width="2"/>
        <text x="16" y="21" font-size="16" text-anchor="middle" fill="white" font-weight="bold">M</text>
      </svg>`;

      const marker = new window.google.maps.Marker({
        position: { lat: store.latitude, lng: store.longitude },
        map: mapInstance,
        title: store.name,
        icon: {
          url: 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svgMarker),
          scaledSize: new window.google.maps.Size(32, 32)
        }
      });

      marker.addListener('click', () => {
        handleStoreSelect(store);
      });

      newMarkers.push(marker);
    });

    setMarkers(newMarkers);
  };

  const handleStoreSelect = (store) => {
    console.log('📊 Opening dashboard for:', store.name);
    setSelectedStore(store);
    setViewMode('dashboard');
  };

  const calculateDistance = (lat1, lon1, lat2, lon2) => {
    const R = 6371;
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a = 
      Math.sin(dLat/2) * Math.sin(dLat/2) +
      Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
      Math.sin(dLon/2) * Math.sin(dLon/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    return R * c;
  };

  const recordVisit = async (storeId) => {
    try {
      await fetch(`${API_BASE_URL}/stores/${storeId}/visit`, {
        method: 'POST'
      });
      console.log(`✅ Visit recorded for store ${storeId}`);
    } catch (error) {
      console.error('Error recording visit:', error);
    }
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount);
  };

  const toggleSimulationMode = () => {
    const newMode = !simulationMode;
    setSimulationMode(newMode);
    simulationModeRef.current = newMode;
    
    if (newMode) {
      console.log('🎮 SIMULATION MODE ENABLED - GPS updates will be ignored');
    } else {
      console.log('📍 GPS MODE ENABLED - Real location tracking active');
    }
  };

  return (
    <div style={{ 
      fontFamily: 'system-ui, -apple-system, sans-serif',
      height: '100vh',
      display: 'flex',
      flexDirection: 'column',
      background: '#f8fafc'
    }}>
      <header style={{
        background: 'linear-gradient(135deg, #0066cc 0%, #004d99 100%)',
        color: 'white',
        padding: '1rem 2rem',
        boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{
              width: '48px',
              height: '48px',
              background: 'white',
              borderRadius: '12px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '24px',
              fontWeight: 'bold',
              color: '#0066cc'
            }}>
              MD
            </div>
            <div>
              <h1 style={{ margin: 0, fontSize: '1.5rem', fontWeight: '600' }}>
                Mother Dairy Store Locator
              </h1>
              <p style={{ margin: 0, fontSize: '0.875rem', opacity: 0.9 }}>
                Store Executive Dashboard
              </p>
            </div>
          </div>
          
          <button
            onClick={toggleSimulationMode}
            style={{
              padding: '0.75rem 1.5rem',
              background: simulationMode ? '#10b981' : 'rgba(255,255,255,0.2)',
              color: 'white',
              border: '2px solid white',
              borderRadius: '8px',
              cursor: 'pointer',
              fontWeight: '600',
              fontSize: '0.875rem'
            }}
          >
            {simulationMode ? '🎮 Simulation ON' : '📍 GPS Mode'}
          </button>
        </div>
      </header>

      {locationError && (
        <div style={{
          background: '#fee2e2',
          color: '#991b1b',
          padding: '1rem 2rem',
          textAlign: 'center',
          fontSize: '0.875rem',
          fontWeight: '500',
          borderBottom: '2px solid #ef4444'
        }}>
          {locationError}
        </div>
      )}

      {userLocation && !locationError && (
        <div style={{
          background: simulationMode ? '#fef3c7' : '#dcfce7',
          color: simulationMode ? '#92400e' : '#166534',
          padding: '0.75rem 2rem',
          textAlign: 'center',
          fontSize: '0.875rem',
          fontWeight: '500',
          borderBottom: simulationMode ? '2px solid #f59e0b' : '2px solid #10b981'
        }}>
          {simulationMode ? '🎮 Simulation Mode - GPS BLOCKED - Use arrow controls' : '🟢 Real-time GPS tracking active'}
        </div>
      )}

      {simulationMode && userLocation && (
        <div style={{
          position: 'fixed',
          bottom: '2rem',
          right: '2rem',
          zIndex: 1000,
          background: 'white',
          borderRadius: '16px',
          padding: '1.5rem',
          boxShadow: '0 8px 24px rgba(0,0,0,0.15)',
          border: '2px solid #0066cc'
        }}>
          <div style={{ 
            textAlign: 'center', 
            marginBottom: '1rem',
            fontWeight: '600',
            color: '#1e293b',
            fontSize: '0.875rem'
          }}>
            Movement Controls
          </div>
          
          {/* Step Size Selector */}
          <div style={{
            marginBottom: '1rem',
            padding: '0.75rem',
            background: '#f1f5f9',
            borderRadius: '8px'
          }}>
            <label style={{
              display: 'block',
              fontSize: '0.75rem',
              color: '#64748b',
              marginBottom: '0.5rem',
              fontWeight: '500'
            }}>
              Step Size: {stepSize}m
            </label>
            <input
              type="range"
              min="1"
              max="1000"
              value={stepSize}
              onChange={(e) => setStepSize(parseInt(e.target.value))}
              style={{
                width: '100%',
                cursor: 'pointer'
              }}
            />
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              fontSize: '0.7rem',
              color: '#94a3b8',
              marginTop: '0.25rem'
            }}>
              <span>1m</span>
              <span>1000m</span>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.5rem' }}>
            <div></div>
            <button
              onClick={() => moveLocation('up')}
              style={{
                padding: '1rem',
                background: '#0066cc',
                color: 'white',
                border: 'none',
                borderRadius: '8px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              <ArrowUp size={24} />
            </button>
            <div></div>
            
            <button
              onClick={() => moveLocation('left')}
              style={{
                padding: '1rem',
                background: '#0066cc',
                color: 'white',
                border: 'none',
                borderRadius: '8px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              <ArrowLeft size={24} />
            </button>
            <div style={{
              padding: '1rem',
              background: '#f1f5f9',
              borderRadius: '8px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '0.7rem',
              color: '#64748b',
              fontWeight: '600',
              textAlign: 'center'
            }}>
              {stepSize}m<br/>per step
            </div>
            <button
              onClick={() => moveLocation('right')}
              style={{
                padding: '1rem',
                background: '#0066cc',
                color: 'white',
                border: 'none',
                borderRadius: '8px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              <ArrowRight size={24} />
            </button>
            
            <div></div>
            <button
              onClick={() => moveLocation('down')}
              style={{
                padding: '1rem',
                background: '#0066cc',
                color: 'white',
                border: 'none',
                borderRadius: '8px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              <ArrowDown size={24} />
            </button>
            <div></div>
          </div>
        </div>
      )}

      <div style={{ display: 'flex', flex: 1, overflow: 'hidden' }}>
        <aside style={{
          width: '320px',
          background: 'white',
          borderRight: '1px solid #e2e8f0',
          overflowY: 'auto',
          display: 'flex',
          flexDirection: 'column'
        }}>
          <div style={{ padding: '1.5rem' }}>
            <div style={{
              display: 'flex',
              gap: '0.5rem',
              marginBottom: '1.5rem'
            }}>
              <button
                onClick={() => setViewMode('map')}
                style={{
                  flex: 1,
                  padding: '0.75rem',
                  background: viewMode === 'map' ? '#0066cc' : '#f1f5f9',
                  color: viewMode === 'map' ? 'white' : '#475569',
                  border: 'none',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  fontWeight: '500',
                  fontSize: '0.875rem'
                }}
              >
                <MapPin size={16} style={{ marginRight: '0.5rem', verticalAlign: 'middle' }} />
                Map
              </button>
              <button
                onClick={() => selectedStore && setViewMode('dashboard')}
                disabled={!selectedStore}
                style={{
                  flex: 1,
                  padding: '0.75rem',
                  background: viewMode === 'dashboard' ? '#0066cc' : '#f1f5f9',
                  color: viewMode === 'dashboard' ? 'white' : '#475569',
                  border: 'none',
                  borderRadius: '8px',
                  cursor: selectedStore ? 'pointer' : 'not-allowed',
                  fontWeight: '500',
                  fontSize: '0.875rem',
                  opacity: selectedStore ? 1 : 0.5
                }}
              >
                <TrendingUp size={16} style={{ marginRight: '0.5rem', verticalAlign: 'middle' }} />
                KPIs
              </button>
            </div>

            <h3 style={{
              margin: '0 0 1rem 0',
              fontSize: '1rem',
              fontWeight: '600',
              color: '#1e293b',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem'
            }}>
              <Navigation size={18} />
              Nearby ({nearbyStores.length})
            </h3>
          </div>

          <div style={{ flex: 1, overflowY: 'auto' }}>
            {loading ? (
              <div style={{ padding: '2rem', textAlign: 'center', color: '#64748b' }}>
                Loading...
              </div>
            ) : nearbyStores.length === 0 ? (
              <div style={{ padding: '2rem', textAlign: 'center', color: '#64748b' }}>
                No stores nearby
              </div>
            ) : (
              nearbyStores.map(store => (
                <div
                  key={store.id}
                  onClick={() => handleStoreSelect(store)}
                  style={{
                    padding: '1rem 1.5rem',
                    borderBottom: '1px solid #f1f5f9',
                    cursor: 'pointer',
                    background: selectedStore?.id === store.id ? '#eff6ff' : 'transparent'
                  }}
                >
                  <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'flex-start',
                    marginBottom: '0.5rem'
                  }}>
                    <h4 style={{
                      margin: 0,
                      fontSize: '0.9rem',
                      fontWeight: '600',
                      color: '#1e293b'
                    }}>
                      {store.name}
                    </h4>
                    <span style={{
                      padding: '0.25rem 0.75rem',
                      borderRadius: '12px',
                      fontSize: '0.75rem',
                      fontWeight: '500',
                      background: store.status === 'open' ? '#dcfce7' : '#fee2e2',
                      color: store.status === 'open' ? '#166534' : '#991b1b'
                    }}>
                      {store.status === 'open' ? 'Open' : 'Closed'}
                    </span>
                  </div>
                  <p style={{
                    margin: '0 0 0.5rem 0',
                    fontSize: '0.8rem',
                    color: '#64748b'
                  }}>
                    {store.address}
                  </p>
                  <div style={{
                    display: 'flex',
                    justifyContent: 'space-between'
                  }}>
                    <span style={{
                      fontSize: '0.8rem',
                      color: '#0066cc',
                      fontWeight: '500'
                    }}>
                      {store.distance.toFixed(1)} km
                    </span>
                    <span style={{
                      fontSize: '0.75rem',
                      color: '#64748b'
                    }}>
                      {store.openingTime} - {store.closingTime}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        </aside>

        <main style={{ flex: 1, position: 'relative', overflow: 'hidden' }}>
          <div 
            id="map" 
            style={{ 
              width: '100%', 
              height: '100%', 
              display: viewMode === 'map' ? 'block' : 'none' 
            }}
          ></div>

          {viewMode === 'dashboard' && selectedStore && (
            <div style={{
              height: '100%',
              overflowY: 'auto',
              padding: '2rem',
              background: '#f8fafc'
            }}>
              <div style={{
                background: 'white',
                borderRadius: '12px',
                padding: '2rem',
                marginBottom: '1.5rem',
                boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
              }}>
                <h2 style={{
                  margin: '0 0 0.5rem 0',
                  fontSize: '1.75rem',
                  fontWeight: '600',
                  color: '#1e293b'
                }}>
                  {selectedStore.name}
                </h2>
                <p style={{
                  margin: 0,
                  color: '#64748b'
                }}>
                  {selectedStore.address}
                </p>
              </div>

              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
                gap: '1.5rem'
              }}>
                <div style={{
                  background: 'linear-gradient(135deg, #0066cc 0%, #004d99 100%)',
                  color: 'white',
                  padding: '1.5rem',
                  borderRadius: '12px'
                }}>
                  <div style={{ fontSize: '0.875rem', opacity: 0.9, marginBottom: '0.5rem' }}>Daily Sales</div>
                  <div style={{ fontSize: '2rem', fontWeight: '700' }}>
                    {formatCurrency(selectedStore.kpis.dailySales)}
                  </div>
                </div>

                <div style={{
                  background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                  color: 'white',
                  padding: '1.5rem',
                  borderRadius: '12px'
                }}>
                  <div style={{ fontSize: '0.875rem', opacity: 0.9, marginBottom: '0.5rem' }}>Monthly Sales</div>
                  <div style={{ fontSize: '2rem', fontWeight: '700' }}>
                    {formatCurrency(selectedStore.kpis.monthlySales)}
                  </div>
                </div>

                <div style={{
                  background: 'linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)',
                  color: 'white',
                  padding: '1.5rem',
                  borderRadius: '12px'
                }}>
                  <div style={{ fontSize: '0.875rem', opacity: 0.9, marginBottom: '0.5rem' }}>Footfall</div>
                  <div style={{ fontSize: '2rem', fontWeight: '700' }}>
                    {selectedStore.kpis.footfall}
                  </div>
                </div>

                <div style={{
                  background: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
                  color: 'white',
                  padding: '1.5rem',
                  borderRadius: '12px'
                }}>
                  <div style={{ fontSize: '0.875rem', opacity: 0.9, marginBottom: '0.5rem' }}>Avg Ticket</div>
                  <div style={{ fontSize: '2rem', fontWeight: '700' }}>
                    {formatCurrency(selectedStore.kpis.averageTicketSize)}
                  </div>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default App;