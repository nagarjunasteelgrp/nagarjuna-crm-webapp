"use client";

import { GoogleMap, Marker, Polyline, useJsApiLoader } from "@react-google-maps/api";
import { useEffect, useState } from "react";
import { useAppSelector } from "@/lib/store";

type LatLng = {
  lat: number;
  lng: number;
};

interface TrackingRecord {
  id: number;
  latitude: number;
  longitude: number;
  address: string;
  trackingType: string;
  dealerId: number | null;
  distance: number;
  userId: number;
  createdAt: string;
  updatedAt: string;
  user: {
    name: string;
    email: string;
  };
  dealer: {
    personName: string;
    companyName: string;
    contactType: string;
    address: string;
  } | null;
  trackingNotes: any[];
  trackingImages: any[];
}

const containerStyle = {
  width: "100%",
  height: "100%",
};

const MapContainer = () => {
  const { activitiesData } = useAppSelector((state) => state?.activities);
  const [points, setPoints] = useState<LatLng[]>([]);
  const [addresses, setAddresses] = useState<string[]>([]);
  const [routePaths, setRoutePaths] = useState<LatLng[][]>([]); // Array of route segments
  const [center, setCenter] = useState<LatLng>({ lat: 20.5937, lng: 78.9629 }); // Center of India by default
  const [directionsService, setDirectionsService] = useState<google.maps.DirectionsService | null>(null);
  const [routeCalculationErrors, setRouteCalculationErrors] = useState<number[]>([]); // Track which segments failed
  const [isCalculating, setIsCalculating] = useState(false); // Track calculation status

  const { isLoaded } = useJsApiLoader({
    googleMapsApiKey: process.env.REACT_APP_GOOGLE_KEY || process.env.NEXT_PUBLIC_API_GOOGLE_KEY || "AIzaSyBZYRXjb6gS8k5GhLiIR4RHNabqJYH1XZc",
  });

  useEffect(() => {
    if (isLoaded && !directionsService) {
      try {
        setDirectionsService(new google.maps.DirectionsService());
      } catch (error) {
        console.error("Failed to initialize DirectionsService:", error);
      }
    }
  }, [isLoaded, directionsService]);

  useEffect(() => {
    if (activitiesData?.activity?.length > 0) {
      // Extract unique locations
      const uniqueLocations: TrackingRecord[] = [];
      const seenCoords = new Set();
      
      activitiesData.activity.forEach((record: TrackingRecord) => {
        const key = `${record.latitude.toFixed(6)},${record.longitude.toFixed(6)}`;
        if (!seenCoords.has(key)) {
          seenCoords.add(key);
          uniqueLocations.push(record);
        }
      });

      // Convert to points and addresses
      const newPoints = uniqueLocations.map((location) => ({
        lat: location.latitude,
        lng: location.longitude,
      })).reverse();
      
      const newAddresses = uniqueLocations.map((location) => 
        location.dealer ? location.dealer.companyName : location.address
      );
      
      setPoints(newPoints);
      setAddresses(newAddresses);
      
      // Set center to the first point or average of all points
      if (newPoints.length > 0) {
        const avgLat = newPoints.reduce((sum, point) => sum + point.lat, 0) / newPoints.length;
        const avgLng = newPoints.reduce((sum, point) => sum + point.lng, 0) / newPoints.length;
        setCenter({ lat: avgLat, lng: avgLng });
      }
      
      // Reset errors and route paths
      setRouteCalculationErrors([]);
      setRoutePaths([]);
      
      // Calculate road-based routes if we have directions service
      if (directionsService && newPoints.length > 1) {
        setIsCalculating(true);
        calculateReliableRoadRoutes(newPoints);
      }
    }
  }, [activitiesData, directionsService]);

  const calculateReliableRoadRoutes = (waypoints: LatLng[]) => {
    if (!directionsService || waypoints.length < 2) {
      setIsCalculating(false);
      return;
    }

    console.log("Starting road route calculation for", waypoints.length, "points");
    
    // For long routes, we'll calculate routes between consecutive points
    // This avoids the waypoint limit and improves reliability
    let completedSegments = 0;
    const totalSegments = waypoints.length - 1;
    
    const calculateSegment = (index: number) => {
      if (index >= waypoints.length - 1) {
        // All segments completed
        setIsCalculating(false);
        console.log("All route segments calculated");
        return;
      }

      const origin = waypoints[index];
      const destination = waypoints[index + 1];
      
      console.log(`Calculating route segment ${index + 1}/${totalSegments}`);
      
      directionsService.route(
        {
          origin: new google.maps.LatLng(origin.lat, origin.lng),
          destination: new google.maps.LatLng(destination.lat, destination.lng),
          travelMode: google.maps.TravelMode.DRIVING,
          // Add optimizations for reliability
          optimizeWaypoints: false,
          provideRouteAlternatives: false,
          unitSystem: google.maps.UnitSystem.METRIC,
          avoidHighways: false,
          avoidTolls: false
        },
        (result, status) => {
          completedSegments++;
          
          if (status === google.maps.DirectionsStatus.OK && result) {
            console.log(`Successfully calculated route segment ${index + 1}`);
            
            // Extract polyline points from directions result
            const routePath: LatLng[] = [];
            try {
              result.routes[0].overview_path.forEach(point => {
                routePath.push({
                  lat: point.lat(),
                  lng: point.lng()
                });
              });
              
              // Update routes array with new route segment
              setRoutePaths(prevRoutes => {
                const newRoutes = [...prevRoutes];
                newRoutes[index] = routePath;
                return newRoutes;
              });
            } catch (error) {
              console.error(`Error processing route segment ${index + 1}:`, error);
              handleRouteCalculationError(index, origin, destination);
            }
          } else {
            console.warn(`Failed to calculate road route for segment ${index + 1}:`, status);
            handleRouteCalculationError(index, origin, destination);
          }
          
          // Calculate next segment
          calculateSegment(index + 1);
        }
      );
    };

    // Start calculating segments
    calculateSegment(0);
  };

  const handleRouteCalculationError = (index: number, origin: LatLng, destination: LatLng) => {
    // Track which segments failed
    setRouteCalculationErrors(prev => [...prev, index]);
    
    // Create a straight line fallback for failed segments
    const straightLinePath = [
      origin,
      destination
    ];
    
    setRoutePaths(prevRoutes => {
      const newRoutes = [...prevRoutes];
      newRoutes[index] = straightLinePath;
      return newRoutes;
    });
  };

  if (!isLoaded) {
    return (
      <div className="h-full w-full flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-lg text-gray-600">Loading Map...</p>
        </div>
      </div>
    );
  }

  return (
    <GoogleMap
      mapContainerStyle={containerStyle}
      center={center}
      zoom={10}
      options={{
        zoomControl: true,
        streetViewControl: false,
        mapTypeControl: false,
        fullscreenControl: true,
        rotateControl: true,
        scrollwheel: true,
        draggable: true,
      }}
    >
      {/* MARKERS */}
      {points.map((point, index) => (
        <Marker
          key={index}
          position={point}
          label={{
            text: `${index + 1}`,
            color: "white",
            fontSize: "12px",
            fontWeight: "bold",
          }}
          title={addresses[index]}
        />
      ))}

      {/* ROAD ROUTES - one polyline for each route segment */}
      {routePaths.map((route, index) => {
        // Determine stroke color based on whether the route calculation succeeded
        const isErrorRoute = routeCalculationErrors.includes(index);
        const strokeColor = isErrorRoute ? "#FF0000" : "#1E40AF"; // Red for errors, blue for success
        
        return (
          <Polyline
            key={index}
            path={route}
            options={{
              strokeColor: strokeColor,
              strokeOpacity: isErrorRoute ? 0.6 : 1, // Slightly transparent for error routes
              strokeWeight: 4,
            }}
          />
        );
      })}
      
      {/* LOADING INDICATOR */}
      {isCalculating && (
        <div className="absolute top-4 left-4 bg-white rounded-lg shadow-lg p-3 z-10">
          <div className="flex items-center space-x-2">
            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-600"></div>
            <span className="text-sm text-gray-700">Calculating routes...</span>
          </div>
        </div>
      )}
    </GoogleMap>
  );
};

export default MapContainer;