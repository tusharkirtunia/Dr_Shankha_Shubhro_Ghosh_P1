"use client";

import React, { useState } from "react";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { getStoredProfile, saveStoredProfile } from "@/lib/contentStore";
import { DoctorProfile } from "@/types/content";
import { GoogleLocationPicker } from "@/components/admin/GoogleLocationPicker";

export default function AdminProfilePage() {
  const [profile, setProfile] = useState<DoctorProfile>(() => getStoredProfile());
  const [successMsg, setSuccessMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [location, setLocation] = useState(() => getStoredProfile().contactLocation);
  const [locationError, setLocationError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!profile.name || !profile.profession || !profile.location) {
      setErrorMsg("Name, profession, and location are required fields.");
      return;
    }
    setErrorMsg("");
    if (!location.city.trim() || !location.country.trim()) {
      setLocationError("City and country are required for a location.");
      return;
    }
    if ((location.latitude == null) !== (location.longitude == null) || (location.latitude != null && (location.latitude < -90 || location.latitude > 90 || location.longitude! < -180 || location.longitude! > 180))) {
      setLocationError("Select a valid map position before saving.");
      return;
    }
    if (location.isPublic && location.locationType === "residential") {
      setLocationError("Confirm explicit approval before publishing a residential address.");
      return;
    }
    setLocationError("");
    const saved = { ...location, updatedAt: new Date().toISOString() };
    saveStoredProfile({ ...profile, contactLocation: saved });
    const persisted = getStoredProfile().contactLocation;
    if (JSON.stringify(persisted) !== JSON.stringify(saved)) { setLocationError("The location could not be verified after saving."); return; }
    setSuccessMsg("Location and profile successfully saved. Changes propagated to public site.");
    setTimeout(() => setSuccessMsg(""), 4000);
  };

  return (
    <AdminLayout title="Verified Profile">
      <div className="max-w-4xl space-y-6">
        {/* Boundary Notice */}
        <div className="bg-amber-50 border border-amber-200 text-amber-900 p-4 rounded-xl text-xs space-y-1">
          <p className="font-semibold">Verified Identity Boundary Notice:</p>
          <p>
            Per project constraints, the verified core facts are strictly restricted to Dr. Shankha Shubhro Ghosh, Radiologist, Kolkata. Do not add unverified institutional affiliations, academic degrees, awards, or clinical credentials.
          </p>
        </div>

        {successMsg && (
          <div className="p-4 bg-teal-50 border border-teal-200 text-teal-900 rounded-xl text-xs font-medium">
            {successMsg}
          </div>
        )}

        {errorMsg && (
          <div className="p-4 bg-rose-50 border border-rose-200 text-rose-900 rounded-xl text-xs font-medium">
            {errorMsg}
          </div>
        )}

        <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-6">
          <h3 className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-3">
            Verified Doctor Facts & Profile Content
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Name <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                required
                value={profile.name}
                onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-xl text-sm focus:ring-2 focus:ring-teal-500 focus:outline-hidden"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Profession <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                required
                value={profile.profession}
                onChange={(e) => setProfile({ ...profile, profession: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-xl text-sm focus:ring-2 focus:ring-teal-500 focus:outline-hidden"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Location <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                required
                value={profile.location}
                onChange={(e) => setProfile({ ...profile, location: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-xl text-sm focus:ring-2 focus:ring-teal-500 focus:outline-hidden"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Tagline
            </label>
            <input
              type="text"
              value={profile.tagline}
              onChange={(e) => setProfile({ ...profile, tagline: e.target.value })}
              className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-xl text-sm focus:ring-2 focus:ring-teal-500 focus:outline-hidden"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Short Biography
            </label>
            <textarea
              rows={3}
              value={profile.shortBio}
              onChange={(e) => setProfile({ ...profile, shortBio: e.target.value })}
              className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-xl text-sm focus:ring-2 focus:ring-teal-500 focus:outline-hidden"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              About Quote
            </label>
            <textarea
              rows={2}
              value={profile.aboutQuote}
              onChange={(e) => setProfile({ ...profile, aboutQuote: e.target.value })}
              className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-xl text-sm focus:ring-2 focus:ring-teal-500 focus:outline-hidden"
            />
          </div>

          <h4 className="text-md font-bold text-slate-900 border-t border-slate-100 pt-4">
            Contact Details (Footer & Contact Section)
          </h4>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Phone</label>
              <input
                type="text"
                value={profile.demoContact.phone}
                onChange={(e) =>
                  setProfile({
                    ...profile,
                    demoContact: { ...profile.demoContact, phone: e.target.value },
                  })
                }
                className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-xl text-sm focus:ring-2 focus:ring-teal-500 focus:outline-hidden"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Email</label>
              <input
                type="text"
                value={profile.demoContact.email}
                onChange={(e) =>
                  setProfile({
                    ...profile,
                    demoContact: { ...profile.demoContact, email: e.target.value },
                  })
                }
                className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-xl text-sm focus:ring-2 focus:ring-teal-500 focus:outline-hidden"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Address / Kolkata Office</label>
              <input
                type="text"
                value={profile.demoContact.address}
                onChange={(e) =>
                  setProfile({
                    ...profile,
                    demoContact: { ...profile.demoContact, address: e.target.value },
                  })
                }
                className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-xl text-sm focus:ring-2 focus:ring-teal-500 focus:outline-hidden"
              />
            </div>
          </div>

          <div className="border-t border-slate-100 pt-5 space-y-4">
            <div>
              <h4 className="text-md font-bold text-slate-900">Contact Location</h4>
              <p className="text-xs text-slate-500 mt-1">Manage the location used by the public map. Visibility is disabled for the initial residential address.</p>
            </div>
            {locationError && <p className="p-3 bg-rose-50 border border-rose-200 text-rose-900 rounded-xl text-xs">{locationError}</p>}
            <GoogleLocationPicker value={location} onChange={setLocation} />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {([['addressLine', 'Address Line'], ['locality', 'Locality / Area'], ['city', 'City'], ['state', 'State'], ['postalCode', 'Postal Code'], ['country', 'Country']] as const).map(([field, label]) => (
                <div key={field}>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">{label}</label>
                  <input value={location[field]} onChange={(e) => setLocation({ ...location, [field]: e.target.value })} className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-xl text-sm focus:ring-2 focus:ring-teal-500 focus:outline-hidden" />
                </div>
              ))}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Location Type</label>
                <select value={location.locationType} onChange={(e) => setLocation({ ...location, locationType: e.target.value as "residential" | "professional" })} className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-xl text-sm">
                  <option value="residential">Residential</option>
                  <option value="professional">Professional Practice</option>
                </select>
              </div>
              <label className="flex items-center gap-3 text-sm text-slate-700 pt-6">
                <input type="checkbox" checked={location.isPublic} onChange={(e) => setLocation({ ...location, isPublic: e.target.checked })} className="h-4 w-4 accent-teal-700" />
                Make location public
              </label>
            </div>
            {location.locationType === "residential" && <p className="text-xs text-amber-800 bg-amber-50 border border-amber-200 rounded-xl p-3">This location is currently marked as residential. Confirm that the doctor has explicitly approved publishing this address before making it visible on the public website.</p>}
          </div>

          <div className="pt-4 border-t border-slate-100 flex items-center justify-end gap-3">
            <button
              type="submit"
              className="px-6 py-2.5 bg-teal-800 text-white rounded-xl text-xs font-semibold hover:bg-teal-900 transition-colors shadow-xs"
            >
              Save Profile Changes
            </button>
          </div>
        </form>
      </div>
    </AdminLayout>
  );
}
