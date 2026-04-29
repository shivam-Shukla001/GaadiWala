import { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Polyline, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Fix for default marker icons in React-Leaflet
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
    iconUrl: icon,
    shadowUrl: iconShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41]
});
L.Marker.prototype.options.icon = DefaultIcon;

// Custom markers
const pickupIcon = new L.Icon({
  iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-green.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

const dropIcon = new L.Icon({
  iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-red.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

const ambulanceIcon = new L.Icon({
  iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-orange.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

// Component to handle auto-zooming to markers
const MapBounds = ({ positions }) => {
  const map = useMap();
  useEffect(() => {
    if (positions && positions.length > 0) {
      if (positions.length === 1) {
        map.setView(positions[0], 13);
      } else {
        const bounds = L.latLngBounds(positions);
        map.fitBounds(bounds, { padding: [50, 50] });
      }
    }
  }, [positions, map]);
  return null;
};

const LocationMap = ({ pickupStr, dropStr, mode = 'standard', onDistanceCalc }) => {
  const [pickupCoord, setPickupCoord] = useState(null);
  const [dropCoord, setDropCoord] = useState(null);
  const [loading, setLoading] = useState(false);

  // Default center (New Delhi)
  const defaultCenter = [28.6139, 77.2090];

  // Simple straight line distance calculation (Haversine formula)
  const calculateDistance = (lat1, lon1, lat2, lon2) => {
    const R = 6371; // Radius of the earth in km
    const dLat = (lat2 - lat1) * (Math.PI / 180);
    const dLon = (lon2 - lon1) * (Math.PI / 180);
    const a = 
      Math.sin(dLat/2) * Math.sin(dLat/2) +
      Math.cos(lat1 * (Math.PI / 180)) * Math.cos(lat2 * (Math.PI / 180)) * 
      Math.sin(dLon/2) * Math.sin(dLon/2); 
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a)); 
    const distance = R * c; // Distance in km
    return distance.toFixed(1);
  };

  useEffect(() => {
    const geocode = async () => {
      setLoading(true);
      try {
        let pCoord = null;
        let dCoord = null;

        // Geocode Pickup
        if (pickupStr && pickupStr.length > 2) {
          const resP = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(pickupStr)}`);
          const dataP = await resP.json();
          if (dataP && dataP.length > 0) {
            pCoord = [parseFloat(dataP[0].lat), parseFloat(dataP[0].lon)];
            setPickupCoord(pCoord);
          }
        } else {
            setPickupCoord(null);
        }

        // Geocode Drop
        if (dropStr && dropStr.length > 2) {
          // Add a small delay to respect Nominatim usage policy
          await new Promise(resolve => setTimeout(resolve, 1000));
          const resD = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(dropStr)}`);
          const dataD = await resD.json();
          if (dataD && dataD.length > 0) {
            dCoord = [parseFloat(dataD[0].lat), parseFloat(dataD[0].lon)];
            setDropCoord(dCoord);
          }
        } else {
            setDropCoord(null);
        }

        // Calculate distance if both available
        if (pCoord && dCoord && onDistanceCalc) {
          const dist = calculateDistance(pCoord[0], pCoord[1], dCoord[0], dCoord[1]);
          // Add 20% to straight line for realistic road distance MVP
          const roadDist = (parseFloat(dist) * 1.2).toFixed(1);
          onDistanceCalc(roadDist);
        }

      } catch (error) {
        console.error("Geocoding error:", error);
      } finally {
        setLoading(false);
      }
    };

    // Debounce geocoding
    const timeoutId = setTimeout(() => {
      if (pickupStr || dropStr) geocode();
    }, 1500);

    return () => clearTimeout(timeoutId);
  }, [pickupStr, dropStr]);

  const activePositions = [];
  if (pickupCoord) activePositions.push(pickupCoord);
  if (dropCoord) activePositions.push(dropCoord);

  return (
    <div className="w-full h-full min-h-[250px] relative rounded-xl overflow-hidden border border-zinc-200 z-0">
      {loading && (
        <div className="absolute top-2 right-2 z-[1000] bg-white px-3 py-1 rounded-full shadow-md text-xs font-medium text-zinc-600 flex items-center">
          <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse mr-2"></div>
          Locating...
        </div>
      )}
      
      <MapContainer 
        center={pickupCoord || defaultCenter} 
        zoom={11} 
        scrollWheelZoom={false} 
        style={{ height: '100%', width: '100%', zIndex: 0 }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        
        {pickupCoord && (
          <Marker position={pickupCoord} icon={mode === 'ambulance' ? ambulanceIcon : pickupIcon}>
            <Popup>{mode === 'ambulance' ? 'Emergency Location' : 'Pickup Location'}</Popup>
          </Marker>
        )}
        
        {dropCoord && (
          <Marker position={dropCoord} icon={dropIcon}>
            <Popup>Destination</Popup>
          </Marker>
        )}

        {pickupCoord && dropCoord && (
          <Polyline 
            positions={[pickupCoord, dropCoord]} 
            color={mode === 'ambulance' ? 'red' : 'blue'} 
            weight={3} 
            dashArray="10, 10" 
            opacity={0.6}
          />
        )}

        <MapBounds positions={activePositions} />
      </MapContainer>
    </div>
  );
};

export default LocationMap;
