import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { Building2, FileText, MapPin, MessageCircle, Navigation } from "lucide-react";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { areas } from "@/data/industrialAreas";
import { quoteEnquiry, serviceEnquiry, whatsappEnquiry } from "@/lib/enquiryLinks";
import { loadGoogleMaps, onMapsAuthFailure } from "@/lib/googleMaps";

const OFFICE = "Our office";
const OFFICE_POSITION = { lat: 20.385599, lng: 72.9276453 };
const DIRECTIONS_URL = "https://www.google.com/maps/dir/?api=1&destination=Shivraj%20Enterprise%2C%20Vapi&destination_place_id=ChIJxWwqylXP4DsRZgmbPfacN6M";
const OFFICE_EMBED = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3739.934290018317!2d72.9276453!3d20.385598999999996!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be0cf55ca2a6cc5%3A0xa3379cf63d9b0966!2sShivraj%20Enterprise!5e0!3m2!1sen!2sin!4v1787908166059!5m2!1sen!2sin";
const SERVICE = "Industrial Manpower";

// Brand blues for map pins (shivraj-900 / shivraj-600); the map canvas cannot read Tailwind classes.
const PIN = { office: "#172554", zone: "#2563EB", label: "#172554" };
const MAP_STYLES = [
  { featureType: "poi", stylers: [{ visibility: "off" }] },
  { featureType: "transit", stylers: [{ visibility: "off" }] },
  { elementType: "geometry", stylers: [{ saturation: -45 }] },
  { featureType: "water", elementType: "geometry", stylers: [{ color: "#B9DAFF" }] },
  { featureType: "road", elementType: "geometry", stylers: [{ lightness: 20 }] },
];

type ZonePin = { name: string; lat: number; lng: number };

const LocationMap = () => {
  const { pathname } = useLocation();
  const [selected, setSelected] = useState(OFFICE);
  const [mapsApi, setMapsApi] = useState<any>(null);
  const [failed, setFailed] = useState(false);
  const container = useRef<HTMLDivElement>(null);
  const map = useRef<any>(null);
  const markers = useRef<Map<string, any>>(new Map());

  const { data: pins = [] } = useQuery<ZonePin[]>({
    queryKey: ["service-zones"],
    staleTime: Infinity,
    retry: false,
    queryFn: async () => {
      const { data, error } = await supabase.functions.invoke("service-zones");
      if (error) throw error;
      return Array.isArray(data?.zones) ? data.zones : [];
    },
  });

  useEffect(() => {
    let active = true;
    let rejected = false;
    const stopListening = onMapsAuthFailure(() => {
      rejected = true;
      if (active) setFailed(true);
    });
    loadGoogleMaps()
      .then((maps) => {
        // A rejected key swaps this container for the office embed, so never draw into it.
        if (!active || rejected || !container.current) return;
        map.current = new maps.Map(container.current, {
          center: OFFICE_POSITION,
          zoom: 11,
          clickableIcons: false,
          mapTypeControl: false,
          streetViewControl: false,
          fullscreenControl: true,
          styles: MAP_STYLES,
        });
        setMapsApi(maps);
      })
      .catch(() => active && setFailed(true));
    return () => {
      active = false;
      stopListening();
    };
  }, []);

  // Draw the office and area pins whenever the map or the saved positions become available.
  useEffect(() => {
    if (!mapsApi || !map.current) return;
    const points = [{ name: OFFICE, ...OFFICE_POSITION }, ...pins];
    const bounds = new mapsApi.LatLngBounds();
    points.forEach((point) => {
      const marker = new mapsApi.Marker({
        map: map.current,
        position: { lat: point.lat, lng: point.lng },
        title: point.name === OFFICE ? "Shivraj Enterprise office" : point.name,
        label: { text: point.name === OFFICE ? "Shivraj Enterprise" : point.name, color: PIN.label, fontSize: "12px", fontWeight: "600" },
      });
      marker.addListener("click", () => setSelected(point.name));
      markers.current.set(point.name, marker);
      bounds.extend({ lat: point.lat, lng: point.lng });
    });
    if (points.length > 1) map.current.fitBounds(bounds, 48);
    const drawn = markers.current;
    return () => {
      drawn.forEach((marker) => {
        mapsApi.event.clearInstanceListeners(marker);
        marker.setMap(null);
      });
      drawn.clear();
    };
  }, [mapsApi, pins]);

  // Highlight the chosen pin and bring it into view.
  useEffect(() => {
    if (!mapsApi) return;
    markers.current.forEach((marker, name) => {
      const isOffice = name === OFFICE;
      const isSelected = name === selected;
      marker.setIcon({
        path: mapsApi.SymbolPath.CIRCLE,
        scale: isSelected ? 11 : isOffice ? 9 : 7,
        fillColor: isOffice ? PIN.office : PIN.zone,
        fillOpacity: 1,
        strokeColor: "#FFFFFF",
        strokeWeight: isSelected ? 4 : 2,
        labelOrigin: new mapsApi.Point(0, isSelected ? 2.4 : 2.8),
      });
      marker.setZIndex(isSelected ? 10 : isOffice ? 5 : 1);
    });
    const chosen = markers.current.get(selected);
    if (chosen && map.current) map.current.panTo(chosen.getPosition());
  }, [mapsApi, pins, selected]);

  const area = areas.find(([name]) => name === selected);
  const enquiry = serviceEnquiry(SERVICE, selected);

  return (
    <section className="py-16 bg-gray-50" aria-labelledby="find-us-title">
      <div className="container mx-auto px-4">
        <h2 id="find-us-title" className="text-2xl font-bold text-shivraj-800 mb-2 text-center">Find Us</h2>
        <p className="text-center text-muted-foreground mb-8">Our Vapi office and the industrial areas we supply. Choose an area to enquire.</p>

        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2 h-96 lg:h-[30rem] rounded-lg overflow-hidden shadow-md bg-shivraj-50">
            {failed ? (
              <iframe
                src={OFFICE_EMBED}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Shivraj Enterprise Location"
                className="w-full h-full"
              ></iframe>
            ) : (
              <div ref={container} className="w-full h-full" role="application" aria-label="Map of the Shivraj Enterprise office and service areas" />
            )}
          </div>

          <div className="flex flex-col gap-4">
            <div className="flex flex-wrap gap-2" role="group" aria-label="Office and service areas">
              {[OFFICE, ...areas.map(([name]) => name)].map((name) => (
                <button
                  key={name}
                  type="button"
                  aria-pressed={selected === name}
                  onClick={() => setSelected(name)}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-2 text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-shivraj-500 ${
                    selected === name
                      ? "border-shivraj-800 bg-shivraj-800 text-white"
                      : "border-shivraj-200 bg-white text-shivraj-800 hover:bg-shivraj-50"
                  }`}
                >
                  {name === OFFICE ? <Building2 size={14} /> : <MapPin size={14} />}
                  {name}
                </button>
              ))}
            </div>

            <div className="flex-1 rounded-lg border border-shivraj-100 bg-white p-6 shadow-sm" aria-live="polite">
              {area ? (
                <>
                  <h3 className="text-lg font-semibold text-shivraj-800 flex items-center gap-2"><MapPin size={18} />{area[0]}</h3>
                  <p className="text-sm text-muted-foreground mt-2 mb-5">{area[1]}</p>
                  <div className="flex flex-col gap-2">
                    <Button asChild>
                      <a href={whatsappEnquiry(enquiry)} target="_blank" rel="noopener noreferrer">
                        <MessageCircle size={16} className="mr-2" />Enquire for {area[0]}
                      </a>
                    </Button>
                    {pathname !== "/contact" && (
                      <Button asChild variant="outline">
                        <Link to={quoteEnquiry(enquiry)}><FileText size={16} className="mr-2" />Send as quote request</Link>
                      </Button>
                    )}
                  </div>
                </>
              ) : (
                <>
                  <h3 className="text-lg font-semibold text-shivraj-800 flex items-center gap-2"><Building2 size={18} />Shivraj Enterprise office</h3>
                  <p className="text-sm text-muted-foreground mt-2 mb-5">
                    Plot No. 228, A/303, Ved Vihar, Near Oswal Samaj Hall, Chharwada, Vapi, Gujarat – 396191
                  </p>
                  <Button asChild>
                    <a href={DIRECTIONS_URL} target="_blank" rel="noopener noreferrer">
                      <Navigation size={16} className="mr-2" />Get directions
                    </a>
                  </Button>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LocationMap;
