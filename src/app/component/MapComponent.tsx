// MapComponent.tsx

import React from 'react';
import { GoogleMap, LoadScript, Marker } from '@react-google-maps/api';

interface MapProps {
    lat: number;
    lng: number;
}

const MapComponent: React.FC<MapProps> = ({ lat, lng }) => {
    const mapStyles: React.CSSProperties = {
        height: '100%',
        width: '100%'
    };

    const defaultCenter = {
        lat: lat,
        lng: lng
    };

    return (
        <LoadScript
            googleMapsApiKey={process.env.API_GOOGLE_KEY || process.env.NEXT_PUBLIC_API_GOOGLE_KEY || 'AIzaSyBZYRXjb6gS8k5GhLiIR4RHNabqJYH1XZc'}
        >
            <GoogleMap
                mapContainerStyle={mapStyles}
                zoom={15}
                center={defaultCenter}
            >
                <Marker position={defaultCenter} />
            </GoogleMap>
        </LoadScript>
    );
};

export default MapComponent;
