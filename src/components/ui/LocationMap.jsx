import { useState } from 'react';
import { MapPin } from 'lucide-react';
import { mapEmbedUrl, mapUrl, siteContent } from '../../content/siteContent.js';

export function LocationMap() {
  const [active, setActive] = useState(false);
  const { address } = siteContent.practice;
  return (
    <div className="location-map">
      {active ? <iframe title="Map to Bozarha Behavioral Health at 1300 Mercantile Lane, Largo, Maryland" src={mapEmbedUrl} referrerPolicy="no-referrer" allowFullScreen /> : (
        <div className="location-map__activation">
          <MapPin size={32} aria-hidden="true" />
          <address>{address.street}<br />{address.unit}<br />{address.city}, {address.region} {address.postalCode}</address>
          <p>Load the interactive map to connect to Google Maps. Google’s privacy policy applies.</p>
          <button className="button-link" type="button" onClick={() => setActive(true)}>Load interactive map</button>
          <a className="text-link" href={mapUrl} target="_blank" rel="noreferrer">Open directions in Google Maps</a>
        </div>
      )}
    </div>
  );
}
