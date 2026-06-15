import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { propertyApi } from '../api/properties';
import LoadingState from '../components/ui/LoadingState';
import EmptyState from '../components/ui/EmptyState';
import ErrorState from '../components/ui/ErrorState';
import { formatPrice, getErrorMessage } from '../utils/errors';

const PLACEHOLDER_IMG =
  'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="280" viewBox="0 0 400 280"%3E%3Crect width="400" height="280" fill="%23e5eeff"/%3E%3Ctext x="50%25" y="50%25" font-family="Inter" font-size="14" fill="%2374777d" text-anchor="middle" dy=".3em"%3ENo image%3C/text%3E%3C/svg%3E';

export default function MyListingsPage() {
  const navigate = useNavigate();
  const [properties, setProperties] = useState([]);
  const [status, setStatus] = useState('loading');
  const [errorMsg, setErrorMsg] = useState('');
  const [deleteModal, setDeleteModal] = useState(null); // property to delete
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState('');

  const fetchListings = async () => {
    setStatus('loading');
    try {
      const res = await propertyApi.getMine();
      setProperties(res.data.properties);
      setStatus('success');
    } catch (err) {
      setErrorMsg(getErrorMessage(err));
      setStatus('error');
    }
  };

  useEffect(() => {
    fetchListings();
  }, []);

  const handleDelete = async () => {
    if (!deleteModal) return;
    setDeleting(true);
    setDeleteError('');
    try {
      await propertyApi.remove(deleteModal._id);
      setProperties((prev) => prev.filter((p) => p._id !== deleteModal._id));
      setDeleteModal(null);
    } catch (err) {
      setDeleteError(getErrorMessage(err));
    } finally {
      setDeleting(false);
    }
  };

  return (
    <main className="max-w-7xl mx-auto px-margin-mobile md:px-margin-desktop py-2xl">
      {/* Header */}
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-lg mb-3xl">
        <div>
          <h1 className="font-display font-bold text-h1 text-primary">My Listings</h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant mt-xs">
            Manage your property portfolio.
          </p>
        </div>
        <Link
          to="/listings/new"
          className="flex items-center gap-sm bg-secondary text-on-secondary px-xl py-md rounded-lg font-button-text text-button-text hover:opacity-90 transition-all shadow-sm active:scale-95 self-start md:self-auto"
        >
          <span className="material-symbols-outlined">add_circle</span>
          Add New Property
        </Link>
      </header>

      {/* Stats (shown when listings exist) */}
      {status === 'success' && properties.length > 0 && (
        <section className="grid grid-cols-1 md:grid-cols-3 gap-lg mb-3xl">
          <div className="bg-surface-container-lowest p-lg rounded-xl border border-surface-container shadow-sm">
            <p className="font-label-md text-label-md text-on-surface-variant uppercase tracking-wider mb-sm">
              Active Listings
            </p>
            <div className="flex items-baseline gap-sm">
              <span className="font-display font-bold text-h2 text-primary">{properties.length}</span>
            </div>
          </div>
          <div className="bg-surface-container-lowest p-lg rounded-xl border border-surface-container shadow-sm">
            <p className="font-label-md text-label-md text-on-surface-variant uppercase tracking-wider mb-sm">
              For Rent
            </p>
            <div className="flex items-baseline gap-sm">
              <span className="font-display font-bold text-h2 text-primary">
                {properties.filter((p) => p.listingPurpose === 'rent').length}
              </span>
            </div>
          </div>
          <div className="bg-surface-container-lowest p-lg rounded-xl border border-surface-container shadow-sm">
            <p className="font-label-md text-label-md text-on-surface-variant uppercase tracking-wider mb-sm">
              For Sale
            </p>
            <div className="flex items-baseline gap-sm">
              <span className="font-display font-bold text-h2 text-primary">
                {properties.filter((p) => p.listingPurpose === 'sale').length}
              </span>
            </div>
          </div>
        </section>
      )}

      {status === 'loading' && <LoadingState label="Loading your listings" />}
      {status === 'error' && <ErrorState message={errorMsg} onRetry={fetchListings} />}

      {status === 'success' && properties.length === 0 && (
        <EmptyState
          title="You haven't listed any properties yet"
          message="PropSpace connects you with buyers and renters worldwide. Start by publishing your first listing today."
          action={
            <Link
              to="/listings/new"
              className="bg-secondary text-on-secondary px-3xl py-md rounded-lg font-button-text text-button-text hover:opacity-90 transition-all shadow-md active:scale-95"
            >
              Create your first listing
            </Link>
          }
        />
      )}

      {status === 'success' && properties.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-xl mb-3xl">
          {properties.map((property) => (
            <ListingCard
              key={property._id}
              property={property}
              onEdit={() => navigate(`/listings/${property._id}/edit`)}
              onDelete={() => setDeleteModal(property)}
            />
          ))}

          {/* "Add another" empty card */}
          <div className="border-2 border-dashed border-outline-variant rounded-xl flex flex-col items-center justify-center p-xl text-center min-h-[400px]">
            <div className="w-16 h-16 rounded-full bg-surface-container flex items-center justify-center mb-lg">
              <span className="material-symbols-outlined text-on-surface-variant text-[28px]">add_home</span>
            </div>
            <h4 className="font-display font-semibold text-h4 text-primary mb-sm">Add Another?</h4>
            <p className="font-body-sm text-body-sm text-on-surface-variant mb-xl max-w-[200px]">
              Expand your portfolio and reach more premium buyers.
            </p>
            <Link
              to="/listings/new"
              className="border border-secondary text-secondary px-lg py-sm rounded-lg font-button-text text-button-text hover:bg-secondary/10 transition-colors"
            >
              Start Listing
            </Link>
          </div>
        </div>
      )}

      {/* Delete Modal */}
      {deleteModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center px-margin-mobile">
          <div
            className="absolute inset-0 bg-primary/40 backdrop-blur-sm"
            onClick={() => setDeleteModal(null)}
          />
          <div className="bg-white w-full max-w-md p-2xl rounded-2xl shadow-2xl relative border border-outline-variant">
            <div className="flex items-center gap-md text-error mb-lg">
              <div className="w-12 h-12 rounded-full bg-error-container/20 flex items-center justify-center">
                <span className="material-symbols-outlined text-error">warning</span>
              </div>
              <h2 className="font-display font-semibold text-h3 text-primary">Confirm Deletion</h2>
            </div>
            <p className="font-body-md text-body-md text-on-surface-variant mb-2xl">
              Are you sure you want to delete{' '}
              <span className="font-bold text-primary">"{deleteModal.title}"</span>? This action is
              permanent and will remove all listing data and images.
            </p>
            {deleteError && (
              <p className="font-body-sm text-body-sm text-error mb-md">{deleteError}</p>
            )}
            <div className="flex flex-col sm:flex-row gap-md">
              <button
                onClick={() => setDeleteModal(null)}
                className="flex-1 px-lg py-md border border-outline text-on-surface font-button-text text-button-text rounded-lg hover:bg-surface-container transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleDelete}
                disabled={deleting}
                className="flex-1 px-lg py-md bg-error text-white font-button-text text-button-text rounded-lg hover:opacity-90 shadow-md transition-colors disabled:opacity-50 flex items-center justify-center gap-sm"
              >
                {deleting && (
                  <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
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

function ListingCard({ property, onEdit, onDelete }) {
  const cover = property.images?.[0] || PLACEHOLDER_IMG;

  return (
    <article className="group bg-surface-container-lowest rounded-xl border border-surface-container overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
      <div className="relative h-56">
        <img
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          src={cover}
          alt={property.title}
          onError={(e) => { e.currentTarget.src = PLACEHOLDER_IMG; }}
        />
        <div className="absolute top-md left-md">
          <span className="bg-on-tertiary-fixed-variant text-white px-md py-xs rounded-full font-label-md text-label-md uppercase tracking-tight">
            Active
          </span>
        </div>
        <div className="absolute bottom-0 left-0 right-0 p-md bg-gradient-to-t from-black/60 to-transparent">
          <p className="text-white font-display font-semibold text-h4">
            {formatPrice(property.price)}
            {property.listingPurpose === 'rent' && (
              <span className="font-body-sm text-body-sm font-normal opacity-80"> /mo</span>
            )}
          </p>
        </div>
      </div>
      <div className="p-lg">
        <h3 className="font-display font-semibold text-h4 text-primary mb-xs truncate">{property.title}</h3>
        <p className="font-body-sm text-body-sm text-on-surface-variant mb-md flex items-center gap-xs">
          <span className="material-symbols-outlined text-[16px]">location_on</span>
          {property.location?.city}, {property.location?.country}
        </p>
        <div className="flex justify-between items-center py-md border-y border-outline-variant/30">
          <div className="flex items-center gap-xs font-label-md text-label-md text-on-surface-variant">
            <span className="material-symbols-outlined text-secondary text-[18px]">home</span>
            {property.propertyType}
          </div>
          <div className="flex items-center gap-xs font-label-md text-label-md text-on-surface-variant capitalize">
            <span className="material-symbols-outlined text-secondary text-[18px]">sell</span>
            For {property.listingPurpose}
          </div>
        </div>
        <div className="mt-lg flex justify-end gap-md">
          <button
            onClick={onEdit}
            className="text-primary hover:text-secondary transition-colors"
            title="Edit listing"
          >
            <span className="material-symbols-outlined">edit</span>
          </button>
          <button
            onClick={onDelete}
            className="text-error hover:opacity-80 transition-opacity"
            title="Delete listing"
          >
            <span className="material-symbols-outlined">delete</span>
          </button>
        </div>
      </div>
    </article>
  );
}
