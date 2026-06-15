import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { propertyApi } from '../api/properties';
import { useAuth } from '../context/useAuth';
import PropertyForm from '../components/property/PropertyForm';
import LoadingState from '../components/ui/LoadingState';
import ErrorState from '../components/ui/ErrorState';
import { getErrorMessage, getFieldErrors } from '../utils/errors';

export default function EditListingPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [property, setProperty] = useState(null);
  const [status, setStatus] = useState('loading');
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    // active flag prevents setState on unmounted component (memory leak prevention)
    let active = true;

    const fetchProperty = async () => {
      if (active) setStatus('loading');
      try {
        const res = await propertyApi.getOne(id);
        if (!active) return;
        const ownerId = res.data.property.owner?._id || res.data.property.owner;
        if (ownerId !== user?._id) {
          setStatus('forbidden');
          return;
        }
        setProperty(res.data.property);
        setStatus('success');
      } catch (err) {
        if (!active) return;
        setErrorMsg(getErrorMessage(err));
        setStatus(err.response?.status === 404 ? 'notfound' : 'error');
      }
    };

    fetchProperty();

    // Cleanup: cancel any pending setState on unmount
    return () => {
      active = false;
    };
  }, [id, user?._id]);

  const handleSubmit = async (payload) => {
    try {
      await propertyApi.update(id, payload);
      navigate(`/listings/${id}`);
    } catch (err) {
      const e = new Error(getErrorMessage(err));
      e.fieldErrors = mapServerFields(getFieldErrors(err));
      throw e;
    }
  };

  if (status === 'loading')
    return (
      <div className="max-w-4xl mx-auto px-margin-desktop py-3xl">
        <LoadingState label="Loading listing" />
      </div>
    );
  if (status === 'notfound')
    return (
      <div className="max-w-4xl mx-auto px-margin-desktop py-3xl">
        <ErrorState title="Listing not found" />
      </div>
    );
  if (status === 'forbidden')
    return (
      <div className="max-w-4xl mx-auto px-margin-desktop py-3xl">
        <ErrorState
          title="You can't edit this listing"
          message="Only the author of a listing can modify it."
        />
      </div>
    );
  if (status === 'error')
    return (
      <div className="max-w-4xl mx-auto px-margin-desktop py-3xl">
        <ErrorState message={errorMsg} />
      </div>
    );

  const initialValues = {
    title: property.title,
    description: property.description,
    price: String(property.price),
    city: property.location?.city || '',
    country: property.location?.country || '',
    propertyType: property.propertyType,
    listingPurpose: property.listingPurpose,
    images: property.images?.length ? property.images : [''],
  };

  return (
    <main className="max-w-4xl mx-auto px-margin-mobile md:px-margin-desktop py-3xl">
      <header className="mb-xl">
        <h1 className="font-display font-bold text-h2 text-primary mb-xs">Edit Listing</h1>
        <p className="font-body-md text-body-md text-on-surface-variant">{property.title}</p>
      </header>
      <PropertyForm
        initialValues={initialValues}
        onSubmit={handleSubmit}
        submitLabel="Save Changes"
      />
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
