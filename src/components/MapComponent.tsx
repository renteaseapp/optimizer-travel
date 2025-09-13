import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react';
import { Place } from '@/types/travel';
import { GoogleMapsService } from '@/services/googleMapsService';

interface MapComponentProps {
  places: Place[];
  onPlaceClick?: (place: Place) => void;
}

const MapComponent = forwardRef<HTMLDivElement, MapComponentProps>(
  ({ places, onPlaceClick }, ref) => {
    const mapElementRef = useRef<HTMLDivElement>(null);
    const [ready, setReady] = useState(false);
    const markersRef = useRef<google.maps.Marker[]>([]);

    useImperativeHandle(ref, () => mapElementRef.current!);

    useEffect(() => {
      let mounted = true;
      const init = async () => {
        if (!mapElementRef.current) return;
        try {
          await GoogleMapsService.initializeService(mapElementRef.current);
          if (mounted) setReady(true);
        } catch (e) {
          console.error('Failed to init Google Maps', e);
        }
      };
      init();
      return () => {
        mounted = false;
      };
    }, []);

    useEffect(() => {
      if (!ready) return;
      const map = GoogleMapsService.getMap();
      if (!map) return;

      // Clear existing markers
      markersRef.current.forEach(marker => marker.setMap(null));
      markersRef.current = [];

      // Add markers for places
      places.forEach(place => {
        const marker = new google.maps.Marker({
          position: { lat: place.lat, lng: place.lng },
          map,
          title: place.name,
          icon: {
            url: 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(`
              <svg width="32" height="32" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
                <circle cx="16" cy="16" r="12" fill="#3B82F6" stroke="white" stroke-width="2"/>
                <circle cx="16" cy="16" r="6" fill="white"/>
              </svg>
            `),
            scaledSize: new google.maps.Size(32, 32),
            anchor: new google.maps.Point(16, 16)
          }
        });

        // Add info window
        const infoWindow = new google.maps.InfoWindow({
          content: `
            <div style="padding: 8px; max-width: 200px;">
              <h3 style="margin: 0 0 8px 0; font-size: 16px; font-weight: bold;">${place.name}</h3>
              <p style="margin: 0 0 8px 0; font-size: 14px; color: #666;">${place.address}</p>
              ${place.rating ? `<div style=\"font-size: 14px;\">⭐ ${place.rating}/5</div>` : ''}
            </div>
          `
        });

        marker.addListener('click', () => {
          infoWindow.open(map, marker);
          onPlaceClick?.(place);
        });

        markersRef.current.push(marker);
      });

      // Adjust map bounds to show all markers
      if (places.length > 0) {
        const bounds = new google.maps.LatLngBounds();
        places.forEach(place => {
          bounds.extend({ lat: place.lat, lng: place.lng });
        });
        map.fitBounds(bounds);
      }
    }, [places, onPlaceClick, ready]);

    return (
      <div 
        ref={mapElementRef} 
        className="w-full h-full rounded-lg"
        style={{ minHeight: '400px' }}
      />
    );
  }
);

MapComponent.displayName = 'MapComponent';

export default MapComponent;