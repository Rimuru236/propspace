import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { propertyApi } from '../api/properties';
import PropertyCard from '../components/property/PropertyCard';
import FilterSidebar from '../components/property/FilterSidebar';
import LoadingState from '../components/ui/LoadingState';
import EmptyState from '../components/ui/EmptyState';
import ErrorState from '../components/ui/ErrorState';
import { getErrorMessage } from '../utils/errors';

const DEFAULT_FILTERS = {
  city: '',
  minPrice: '',
  maxPrice: '',
  propertyType: '',
  listingPurpose: '',
};

export default function HomePage() {
  const [filters, setFilters] = useState(DEFAULT_FILTERS);
  const [page, setPage] = useState(1);
  const [data, setData] = useState(null);
  const [status, setStatus] = useState('loading');
  const [errorMsg, setErrorMsg] = useState('');
  const [heroSearchCity, setHeroSearchCity] = useState('');

  const fetchFeed = useCallback(async (currentFilters, currentPage) => {
    setStatus('loading');
    setErrorMsg('');
    try {
      const params = { page: currentPage, limit: 9 };
      if (currentFilters.city) params.city = currentFilters.city;
      if (currentFilters.minPrice) params.minPrice = currentFilters.minPrice;
      if (currentFilters.maxPrice) params.maxPrice = currentFilters.maxPrice;
      if (currentFilters.propertyType) params.propertyType = currentFilters.propertyType;
      if (currentFilters.listingPurpose) params.listingPurpose = currentFilters.listingPurpose;

      const res = await propertyApi.getFeed(params);
      setData(res.data);
      setStatus('success');
    } catch (err) {
      setErrorMsg(getErrorMessage(err));
      setStatus('error');
    }
  }, []);

  useEffect(() => {
    fetchFeed(filters, page);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fetchFeed, filters, page]);

  const handleApplyFilters = (newFilters) => {
    setPage(1);
    setFilters(newFilters);
  };

  const handleHeroSearch = (e) => {
    e.preventDefault();
    handleApplyFilters({ ...filters, city: heroSearchCity });
  };

  const resultLabel = data
    ? filters.city
      ? `Properties in ${filters.city}`
      : 'All Properties'
    : 'Browsing Properties';

  return (
    <div>
      {/* Hero Section */}
      <section className="relative w-full h-[420px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            className="w-full h-full object-cover brightness-50"
            src="https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1400&auto=format&fit=crop&q=80"
            alt="City skyline"
            onError={(e) => { e.currentTarget.style.display = 'none'; }}
          />
        </div>
        <div className="relative z-10 text-center px-margin-mobile w-full max-w-3xl mx-auto">
          <h1 className="font-display font-bold text-h1 text-white mb-xl drop-shadow-lg">
            Find your next property with PropSpace
          </h1>
          <form
            onSubmit={handleHeroSearch}
            className="bg-white p-sm rounded-xl shadow-xl flex flex-col md:flex-row gap-sm items-center"
          >
            <div className="flex-1 flex items-center px-md border-b md:border-b-0 md:border-r border-outline-variant w-full">
              <span className="material-symbols-outlined text-outline">location_on</span>
              <input
                type="text"
                value={heroSearchCity}
                onChange={(e) => setHeroSearchCity(e.target.value)}
                placeholder="City, neighborhood..."
                className="w-full border-none focus:ring-0 font-body-md text-on-surface bg-transparent outline-none px-sm"
              />
            </div>
            <button
              type="submit"
              className="w-full md:w-auto bg-secondary text-on-secondary px-2xl py-md rounded-lg font-button-text text-button-text flex items-center justify-center gap-sm hover:opacity-90 transition-all"
            >
              <span className="material-symbols-outlined">search</span> Search
            </button>
          </form>
        </div>
      </section>

      {/* Main Content */}
      <main className="max-w-[1440px] mx-auto px-margin-desktop py-3xl flex flex-col md:flex-row gap-xl">
        {/* Sidebar */}
        <aside className="w-full md:w-[280px] shrink-0">
          <FilterSidebar initialFilters={filters} onApply={handleApplyFilters} />
        </aside>

        {/* Grid */}
        <section className="flex-1">
          <div className="flex justify-between items-center mb-xl">
            <div>
              <h2 className="font-display font-semibold text-h3 text-primary">{resultLabel}</h2>
              {status === 'success' && data && (
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  Showing {data.items.length} of {data.total || data.items.length} listings
                </p>
              )}
            </div>
          </div>

          {status === 'loading' && <LoadingState label="Loading listings" />}

          {status === 'error' && (
            <ErrorState message={errorMsg} onRetry={() => fetchFeed(filters, page)} />
          )}

          {status === 'success' && data.items.length === 0 && (
            <EmptyState
              title="No properties match your filters"
              message="Try widening your search by clearing some filters."
              action={
                <button
                  onClick={() => handleApplyFilters(DEFAULT_FILTERS)}
                  className="bg-secondary text-on-secondary px-xl py-md rounded-lg font-button-text text-button-text hover:opacity-90 transition-all"
                >
                  Clear filters
                </button>
              }
            />
          )}

          {status === 'success' && data.items.length > 0 && (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-xl">
                {data.items.map((property) => (
                  <PropertyCard key={property._id} property={property} />
                ))}
              </div>

              {data.totalPages > 1 && (
                <div className="mt-3xl flex justify-center items-center gap-sm">
                  <button
                    onClick={() => setPage((p) => p - 1)}
                    disabled={page <= 1}
                    className="w-10 h-10 flex items-center justify-center rounded-lg border border-outline-variant text-on-surface hover:bg-surface-container transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    <span className="material-symbols-outlined">chevron_left</span>
                  </button>

                  {Array.from({ length: data.totalPages }, (_, i) => i + 1)
                    .filter((p) => p === 1 || p === data.totalPages || Math.abs(p - page) <= 1)
                    .reduce((acc, p, idx, arr) => {
                      if (idx > 0 && arr[idx - 1] !== p - 1) acc.push('...');
                      acc.push(p);
                      return acc;
                    }, [])
                    .map((p, idx) =>
                      p === '...' ? (
                        <span key={`ellipsis-${idx}`} className="px-sm text-outline">…</span>
                      ) : (
                        <button
                          key={p}
                          onClick={() => setPage(p)}
                          className={`w-10 h-10 flex items-center justify-center rounded-lg font-bold transition-colors ${
                            p === page
                              ? 'bg-primary text-white'
                              : 'border border-outline-variant text-on-surface hover:bg-surface-container'
                          }`}
                        >
                          {p}
                        </button>
                      )
                    )}

                  <button
                    onClick={() => setPage((p) => p + 1)}
                    disabled={page >= data.totalPages}
                    className="w-10 h-10 flex items-center justify-center rounded-lg border border-outline-variant text-on-surface hover:bg-surface-container transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    <span className="material-symbols-outlined">chevron_right</span>
                  </button>
                </div>
              )}
            </>
          )}
        </section>
      </main>
    </div>
  );
}
