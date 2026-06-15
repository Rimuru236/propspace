import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { propertyApi } from '../api/properties';
import { useAuth } from '../context/useAuth';
import LoadingState from '../components/ui/LoadingState';
import ErrorState from '../components/ui/ErrorState';
import { formatPrice, getErrorMessage } from '../utils/errors';

const PLACEHOLDER_IMG =
  'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="800" height="500" viewBox="0 0 800 500"%3E%3Crect width="800" height="500" fill="%23e5eeff"/%3E%3Ctext x="50%25" y="50%25" font-family="Inter" font-size="20" fill="%2374777d" text-anchor="middle" dy=".3em"%3ENo image provided%3C/text%3E%3C/svg%3E';

export default function PropertyDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();

  const [property, setProperty] = useState(null);
  const [status, setStatus] = useState('loading');
  const [errorMsg, setErrorMsg] = useState('');
  const [activeImage, setActiveImage] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState('');
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  useEffect(() => {
    // active flag: prevents setState after component unmounts (memory leak prevention)
    let active = true;

    const fetchProperty = async () => {
      if (active) {
        setStatus('loading');
        setErrorMsg('');
      }
      try {
        const res = await propertyApi.getOne(id);
        if (!active) return;
        setProperty(res.data.property);
        setActiveImage(0);
        setStatus('success');
      } catch (err) {
        if (!active) return;
        setErrorMsg(getErrorMessage(err));
        setStatus(err.response?.status === 404 ? 'notfound' : 'error');
      }
    };

    fetchProperty();

    // Cleanup: cancel pending setState on unmount
    return () => {
      active = false;
    };
  }, [id]);

  const isOwner =
    isAuthenticated &&
    property &&
    (property.owner?._id === user?._id || property.owner === user?._id);

  const handleDelete = async () => {
    setDeleting(true);
    setDeleteError('');
    try {
      await propertyApi.remove(id);
      navigate('/my-listings', { replace: true });
    } catch (err) {
      setDeleteError(getErrorMessage(err));
      setDeleting(false);
      setShowDeleteModal(false);
    }
  };

  if (status === 'loading')
    return (
      <div className="max-w-[1440px] mx-auto px-margin-desktop py-3xl">
        <LoadingState label="Loading listing" />
      </div>
    );
  if (status === 'notfound')
    return (
      <div className="max-w-[1440px] mx-auto px-margin-desktop py-3xl">
        <ErrorState
          title="Listing not found"
          message="This property may have been removed or never existed."
        />
      </div>
    );
  if (status === 'error')
    return (
      <div className="max-w-[1440px] mx-auto px-margin-desktop py-3xl">
        <ErrorState message={errorMsg} />
      </div>
    );

  const images = property.images?.length ? property.images : [PLACEHOLDER_IMG];

  return (
    <main className="max-w-[1440px] mx-auto px-margin-mobile md:px-margin-desktop py-xl">
      {/* Breadcrumb / back */}
      <nav
        className="flex items-center gap-xs mb-lg group cursor-pointer w-fit"
        onClick={() => navigate(-1)}
      >
        <span className="material-symbols-outlined text-secondary text-[18px]">arrow_back</span>
        <span className="font-label-md text-label-md text-on-surface-variant group-hover:text-secondary transition-colors">
          Back to listings
        </span>
      </nav>

      {/* Gallery */}
      <section className="grid grid-cols-12 gap-xs mb-2xl rounded-xl overflow-hidden h-[400px] md:h-[500px]">
        <div className="col-span-12 md:col-span-8 h-full relative group cursor-pointer overflow-hidden">
          <img
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            src={images[activeImage]}
            alt={property.title}
            onError={(e) => {
              e.currentTarget.src = PLACEHOLDER_IMG;
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
        </div>

        {images.length > 1 && (
          <div className="hidden md:grid col-span-4 grid-rows-2 gap-xs h-full">
            {images.slice(1, 3).map((img, idx) => (
              <div
                key={img + idx}
                className="relative group cursor-pointer overflow-hidden"
                onClick={() => setActiveImage(idx + 1)}
              >
                <img
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  src={img}
                  alt=""
                  onError={(e) => {
                    e.currentTarget.src = PLACEHOLDER_IMG;
                  }}
                />
                {idx === 1 && images.length > 3 && (
                  <button className="absolute bottom-md right-md bg-surface/90 backdrop-blur px-md py-sm rounded-lg border border-outline-variant font-label-md text-label-md flex items-center gap-sm hover:bg-surface transition-all">
                    <span className="material-symbols-outlined text-[18px]">grid_view</span>
                    View all {images.length} photos
                  </button>
                )}
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Thumbnail strip on mobile */}
      {images.length > 1 && (
        <div className="md:hidden flex gap-sm overflow-x-auto mb-xl">
          {images.map((img, idx) => (
            <button
              key={img + idx}
              onClick={() => setActiveImage(idx)}
              className={`flex-shrink-0 h-16 w-20 overflow-hidden rounded-lg border-2 transition-all ${
                idx === activeImage ? 'border-secondary' : 'border-outline-variant'
              }`}
            >
              <img
                src={img}
                alt=""
                className="h-full w-full object-cover"
                onError={(e) => {
                  e.currentTarget.src = PLACEHOLDER_IMG;
                }}
              />
            </button>
          ))}
        </div>
      )}

      {/* Content columns */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-xl">
        {/* Left: Details */}
        <div className="md:col-span-8 space-y-xl">
          <div className="space-y-sm">
            <div className="flex flex-wrap items-center gap-sm">
              <span className="bg-tertiary-fixed text-on-tertiary-fixed-variant px-sm py-[2px] rounded-full text-[12px] font-bold tracking-wider uppercase">
                Active Listing
              </span>
              <span className="bg-surface-container text-primary px-sm py-[2px] rounded-full text-[12px] font-bold tracking-wider uppercase">
                {property.propertyType}
              </span>
            </div>

            <div className="flex flex-col md:flex-row md:items-end justify-between gap-md">
              <div>
                <h2 className="font-display font-bold text-h1 text-primary">{property.title}</h2>
                <p className="flex items-center gap-xs text-on-surface-variant mt-xs font-body-md text-body-md">
                  <span className="material-symbols-outlined text-secondary text-[20px]">
                    location_on
                  </span>
                  {property.location?.city}, {property.location?.country}
                </p>
              </div>
              <div className="text-left md:text-right">
                <p className="font-display font-semibold text-h2 text-primary">
                  {formatPrice(property.price)}
                </p>
                {property.listingPurpose === 'rent' && (
                  <p className="font-body-sm text-body-sm text-on-surface-variant">per month</p>
                )}
                <p className="font-body-sm text-body-sm text-on-surface-variant capitalize">
                  For {property.listingPurpose}
                </p>
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="space-y-md">
            <h3 className="font-display font-semibold text-h3 text-primary border-l-4 border-secondary pl-md">
              Property Overview
            </h3>
            <p className="font-body-lg text-body-lg text-on-surface-variant leading-relaxed whitespace-pre-line">
              {property.description}
            </p>
          </div>
        </div>

        {/* Right: Owner card + owner actions */}
        <div className="md:col-span-4 space-y-lg">
          <div className="bg-surface-container-lowest p-lg rounded-xl shadow-sm border border-outline-variant/20 sticky top-[88px]">
            <div className="flex items-center gap-md mb-lg">
              <div className="w-14 h-14 rounded-full bg-surface-container flex items-center justify-center border-2 border-outline-variant">
                <span className="material-symbols-outlined text-primary text-[28px]">person</span>
              </div>
              <div>
                <p className="font-label-md text-label-md text-on-surface-variant">Listed by</p>
                <h4 className="font-display font-semibold text-h4 text-primary">
                  {property.owner?.username || 'A PropSpace member'}
                </h4>
              </div>
            </div>

            {property.owner?.phone && (
              <div className="space-y-sm border-t border-outline-variant pt-lg mb-lg">
                <p className="flex items-center gap-md text-on-surface-variant font-body-md text-body-md">
                  <span className="material-symbols-outlined text-primary">call</span>
                  {property.owner.phone}
                </p>
              </div>
            )}

            {deleteError && (
              <div className="bg-error-container/30 border border-error/30 rounded-lg px-lg py-md mb-md">
                <p className="font-body-sm text-body-sm text-error">{deleteError}</p>
              </div>
            )}

            {/* Owner-only actions */}
            {isOwner && (
              <div className="flex flex-col gap-sm mt-md border-t border-outline-variant pt-lg">
                <Link
                  to={`/listings/${property._id}/edit`}
                  className="w-full bg-secondary text-on-secondary font-button-text text-button-text py-md rounded-lg hover:opacity-90 transition-all flex items-center justify-center gap-sm active:scale-95"
                >
                  <span className="material-symbols-outlined text-[20px]">edit</span>
                  Edit Listing
                </Link>
                <button
                  onClick={() => setShowDeleteModal(true)}
                  className="w-full border border-error text-error font-button-text text-button-text py-md rounded-lg hover:bg-error-container/20 transition-all flex items-center justify-center gap-sm active:scale-95"
                >
                  <span className="material-symbols-outlined text-[20px]">delete</span>
                  Delete Property
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Delete confirmation modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center px-margin-mobile">
          <div
            className="absolute inset-0 bg-primary/40 backdrop-blur-sm"
            onClick={() => setShowDeleteModal(false)}
          />
          <div className="bg-surface-container-lowest w-full max-w-md p-2xl rounded-2xl shadow-2xl relative border border-outline-variant">
            <div className="flex items-center gap-md text-error mb-lg">
              <div className="w-12 h-12 rounded-full bg-error-container/20 flex items-center justify-center">
                <span className="material-symbols-outlined text-error">warning</span>
              </div>
              <h2 className="font-display font-semibold text-h3 text-primary">Confirm Deletion</h2>
            </div>
            <p className="font-body-md text-body-md text-on-surface-variant mb-2xl">
              Are you sure you want to permanently remove{' '}
              <span className="font-bold text-primary">"{property.title}"</span>? This action cannot
              be undone.
            </p>
            <div className="flex flex-col sm:flex-row gap-md">
              <button
                onClick={() => setShowDeleteModal(false)}
                className="flex-1 px-lg py-md border border-outline text-on-surface font-button-text text-button-text rounded-lg hover:bg-surface-container transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleDelete}
                disabled={deleting}
                className="flex-1 px-lg py-md bg-error text-white font-button-text text-button-text rounded-lg hover:opacity-90 transition-colors disabled:opacity-50 flex items-center justify-center gap-sm"
              >
                {deleting && (
                  <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    />
                  </svg>
                )}
                Yes, Delete Listing
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
