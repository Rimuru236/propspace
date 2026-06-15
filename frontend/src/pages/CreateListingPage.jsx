import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { propertyApi } from '../api/properties';
import PropertyForm from '../components/property/PropertyForm';
import { getErrorMessage, getFieldErrors } from '../utils/errors';

export default function CreateListingPage() {
  const navigate = useNavigate();
  const [toast, setToast] = useState(false);

  const handleSubmit = async (payload) => {
    try {
      const res = await propertyApi.create(payload);
      setToast(true);
      setTimeout(() => {
        navigate(`/listings/${res.data.property._id}`);
      }, 1500);
    } catch (err) {
      const e = new Error(getErrorMessage(err));
      e.fieldErrors = mapServerFields(getFieldErrors(err));
      throw e;
    }
  };

  return (
    <main className="max-w-4xl mx-auto px-margin-mobile md:px-margin-desktop py-3xl">
      <header className="mb-xl text-center md:text-left">
        <h1 className="font-display font-bold text-h2 text-primary mb-xs">Create New Listing</h1>
        <p className="font-body-md text-body-md text-on-surface-variant">
          Fill in the details to publish your property to the PropSpace network.
        </p>
      </header>

      <PropertyForm onSubmit={handleSubmit} submitLabel="Publish Listing" />

      {/* Success Toast */}
      <div
        className={`fixed bottom-xl right-xl z-[100] flex items-center gap-md bg-primary text-white px-lg py-md rounded-xl shadow-2xl border border-primary-container transition-all duration-500 ${
          toast ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0 pointer-events-none'
        }`}
      >
        <div className="w-8 h-8 bg-on-tertiary-container/20 rounded-full flex items-center justify-center">
          <span
            className="material-symbols-outlined text-on-tertiary-fixed-variant"
            style={{ fontVariationSettings: "'FILL' 1" }}
          >
            check_circle
          </span>
        </div>
        <div>
          <p className="font-button-text text-button-text">Listing created successfully</p>
          <p className="font-body-sm text-body-sm opacity-80">Your property is now live.</p>
        </div>
      </div>
    </main>
  );
}

function mapServerFields(fieldErrors) {
  const mapped = {};
  Object.entries(fieldErrors).forEach(([key, value]) => {
    if (key === 'location.city') mapped.city = value;
    else if (key === 'location.country') mapped.country = value;
    else mapped[key] = value;
  });
  return mapped;
}
