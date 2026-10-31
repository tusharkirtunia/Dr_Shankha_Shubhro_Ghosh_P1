"use client";
/* Google Maps has no package typings in this project; runtime API objects are intentionally dynamic. */
/* eslint-disable @typescript-eslint/no-explicit-any */

import React, { useEffect, useRef, useState } from "react";
import { ContactLocation } from "@/types/content";

type Props = { value: ContactLocation; onChange: (value: ContactLocation) => void };
const key = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;
const mapId = process.env.NEXT_PUBLIC_GOOGLE_MAP_ID;
const fields: Array<[keyof ContactLocation, string]> = [
  ["addressLine", "Address Line"], ["locality", "Locality / Area"], ["city", "City"],
  ["state", "State"], ["postalCode", "Postal Code"], ["country", "Country"],
];

function loadGoogle() {
  if (!key) return Promise.reject(new Error("Google Maps is not configured."));
  const existing = document.querySelector("script[data-google-maps]") as HTMLScriptElement | null;
  if (existing) return new Promise<void>((resolve, reject) => { existing.addEventListener("load", () => resolve()); existing.addEventListener("error", () => reject(new Error("Google Maps could not load."))); if ((window as any).google) resolve(); });
  return new Promise<void>((resolve, reject) => { const script = document.createElement("script"); script.dataset.googleMaps = "true"; script.src = `https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(key)}&v=weekly&libraries=places`; script.async = true; script.onload = () => resolve(); script.onerror = () => reject(new Error("Google Maps could not load. Check the API key and Google Cloud configuration.")); document.head.appendChild(script); });
}

export function GoogleLocationPicker({ value, onChange }: Props) {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapObject = useRef<any>(null);
  const marker = useRef<any>(null);
  const [mapError, setMapError] = useState("");
  const [search, setSearch] = useState("");

  const updatePosition = (lat: number, lng: number) => {
    if (!Number.isFinite(lat) || !Number.isFinite(lng)) return;
    if (marker.current) marker.current.position = { lat, lng };
    onChange({ ...value, latitude: lat, longitude: lng });
  };

  useEffect(() => {
    let mounted = true;
    if (!mapRef.current) return;
    loadGoogle().then(async () => {
      if (!mounted || !mapRef.current) return;
      const maps = (window as any).google.maps;
      const center = { lat: value.latitude ?? 23.5204, lng: value.longitude ?? 87.3119 };
      mapObject.current = new maps.Map(mapRef.current, { center, zoom: value.latitude != null && value.longitude != null ? 17 : 12, mapId: mapId || undefined, zoomControl: true, streetViewControl: false, fullscreenControl: true });
      try {
        const markerLib = await maps.importLibrary("marker");
        marker.current = new markerLib.AdvancedMarkerElement({ map: mapObject.current, position: center, gmpDraggable: true, title: "Selected location" });
        marker.current.addListener("dragend", (event: any) => { const p = event.latLng || marker.current.position; updatePosition(typeof p.lat === "function" ? p.lat() : p.lat, typeof p.lng === "function" ? p.lng() : p.lng); });
      } catch { marker.current = new maps.Marker({ map: mapObject.current, position: center, draggable: true }); marker.current.addListener("dragend", () => { const p = marker.current.getPosition(); updatePosition(p.lat(), p.lng()); }); }
      mapObject.current.addListener("click", (event: any) => { if (event.latLng) updatePosition(event.latLng.lat(), event.latLng.lng()); });
    }).catch((error) => mounted && setMapError(error.message));
    return () => { mounted = false; if (mapObject.current) mapObject.current = null; };
  // Initialising once is intentional; controlled updates are handled by marker interactions.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const chooseSearch = async () => {
    if (!search.trim() || !(window as any).google?.maps) return;
    const service = new (window as any).google.maps.places.AutocompleteService();
    service.getPlacePredictions({ input: search }, (predictions: any[], status: string) => {
      if (status !== "OK" || !predictions?.[0]) { setMapError("No matching place was found. You can continue editing the address manually."); return; }
      const places = new (window as any).google.maps.places.PlacesService(mapObject.current);
      places.getDetails({ placeId: predictions[0].place_id, fields: ["geometry", "formatted_address", "address_components"] }, (place: any, detailStatus: string) => {
        if (detailStatus !== "OK" || !place?.geometry?.location) { setMapError("The selected place has no usable map position."); return; }
        const p = place.geometry.location; const lat = p.lat(); const lng = p.lng();
        mapObject.current?.setCenter({ lat, lng }); mapObject.current?.setZoom(17); updatePosition(lat, lng);
        const next = { ...value }; (place.address_components || []).forEach((component: any) => { const type = component.types?.[0]; const text = component.long_name; if (type === "street_number" || type === "route") next.addressLine = `${next.addressLine ? `${next.addressLine}, ` : ""}${text}`; if (type === "sublocality" || type === "sublocality_level_1") next.locality = text; if (type === "locality") next.city = text; if (type === "administrative_area_level_1") next.state = text; if (type === "postal_code") next.postalCode = text; if (type === "country") next.country = text; }); onChange({ ...next, latitude: lat, longitude: lng });
      });
    });
  };

  return <div className="space-y-4">
    <div><label htmlFor="location-search" className="block text-xs font-semibold text-slate-700 mb-1">Search for a location</label><div className="flex gap-2"><input id="location-search" value={search} onChange={(e) => setSearch(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); void chooseSearch(); } }} placeholder="Address, hospital, landmark or locality" className="min-w-0 flex-1 px-3.5 py-2.5 bg-white border border-slate-300 rounded-xl text-sm" /><button type="button" onClick={() => void chooseSearch()} className="px-4 py-2 bg-slate-800 text-white rounded-xl text-xs font-semibold">Search</button></div></div>
    {!key && <p className="p-3 bg-amber-50 border border-amber-200 rounded-xl text-xs text-amber-900">Interactive map and Google search require NEXT_PUBLIC_GOOGLE_MAPS_API_KEY. Your saved address fields remain available.</p>}
    {mapError && <p role="status" className="p-3 bg-rose-50 border border-rose-200 rounded-xl text-xs text-rose-900">{mapError}</p>}
    <div ref={mapRef} className="h-[340px] sm:h-[460px] rounded-xl border border-slate-200 bg-slate-100" aria-label="Interactive location map" />
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">{fields.map(([field, label]) => <label key={field} className="text-xs font-semibold text-slate-700">{label}<input value={value[field] as string} onChange={(e) => onChange({ ...value, [field]: e.target.value })} className="mt-1 w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-xl text-sm font-normal" /></label>)}</div>
    <p className="text-xs text-slate-600">Latitude: <strong>{value.latitude?.toFixed(7) ?? "Not selected"}</strong> · Longitude: <strong>{value.longitude?.toFixed(7) ?? "Not selected"}</strong></p>
  </div>;
}
