import { Link } from 'react-router-dom';
import { formatPrice } from '../../utils/errors';

const PLACEHOLDER_IMG =
  'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="280" viewBox="0 0 400 280"%3E%3Crect width="400" height="280" fill="%23e5eeff"/%3E%3Ctext x="50%25" y="50%25" font-family="Inter" font-size="14" fill="%2374777d" text-anchor="middle" dy=".3em"%3ENo image provided%3C/text%3E%3C/svg%3E';

export default function PropertyCard({ property }) {
  const cover = property.images?.[0] || PLACEHOLDER_IMG;

  return (
    <Link
      to={`/listings/${property._id}`}
      className="tonal-layer-1 rounded-lg overflow-hidden flex flex-col group cursor-pointer border border-outline-variant/30 transition-all duration-300 hover:-translate-y-1"
    >
      <div className="relative h-48 overflow-hidden">
        <img
          src={cover}
          alt={property.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          onError={(e) => {
            e.currentTarget.src = PLACEHOLDER_IMG;
          }}
        />
        <div className="absolute top-sm right-sm bg-white/90 backdrop-blur-sm px-sm py-xs rounded-lg font-label-md text-label-md shadow-sm text-secondary font-bold">
          {property.listingPurpose === 'rent' ? 'FOR RENT' : 'FOR SALE'}
        </div>
      </div>
      <div className="p-lg flex flex-col flex-1">
        <div className="flex justify-between items-start mb-sm">
          <h4 className="font-display font-semibold text-h4 text-primary">
            {formatPrice(property.price)}
            {property.listingPurpose === 'rent' && (
              <span className="font-body-sm text-body-sm font-normal text-on-surface-variant"> /mo</span>
            )}
          </h4>
        </div>
        <h3 className="font-body-lg text-body-lg text-on-surface font-semibold mb-xs truncate">
          {property.title}
        </h3>
        <p className="font-body-sm text-body-sm text-on-surface-variant flex items-center gap-xs mb-md">
          <span className="material-symbols-outlined text-[16px]">location_on</span>
          {property.location?.city}, {property.location?.country}
        </p>
        <div className="mt-auto pt-md border-t border-outline-variant flex justify-between text-on-surface-variant">
          <div className="flex items-center gap-xs font-body-sm text-body-sm">
            <span className="material-symbols-outlined text-[16px]">home</span>
            {property.propertyType}
          </div>
        </div>
      </div>
    </Link>
  );
}
