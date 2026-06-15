import { useState } from 'react';
import Button from '../ui/Button';
import InputField from '../ui/InputField';
import SelectField from '../ui/SelectField';

const PROPERTY_TYPES = ['', 'Apartment', 'House', 'Studio'];
const PURPOSES = ['', 'rent', 'sale'];

export default function FilterSidebar({ initialFilters, onApply }) {
  const [filters, setFilters] = useState(initialFilters);

  const handleChange = (e) => {
    setFilters((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onApply(filters);
  };

  const handleReset = () => {
    const cleared = { city: '', minPrice: '', maxPrice: '', propertyType: '', listingPurpose: '' };
    setFilters(cleared);
    onApply(cleared);
  };

  return (
    <div className="space-y-xl">
      <form
        onSubmit={handleSubmit}
        className="bg-surface-container-lowest p-lg rounded-lg border border-outline-variant"
      >
        <div className="flex justify-between items-center mb-lg">
          <h3 className="font-display font-semibold text-h4 text-primary">Filters</h3>
          <button
            type="button"
            onClick={handleReset}
            className="font-label-md text-label-md text-secondary hover:underline underline-offset-4"
          >
            Clear all
          </button>
        </div>

        <div className="space-y-lg">
          {/* Location */}
          <div>
            <label className="font-label-md text-label-md text-on-surface-variant block mb-sm">
              Location
            </label>
            <div className="relative">
              <span className="material-symbols-outlined absolute left-sm top-1/2 -translate-y-1/2 text-outline text-[18px]">
                search
              </span>
              <input
                name="city"
                value={filters.city}
                onChange={handleChange}
                type="text"
                placeholder="City, e.g. Douala"
                className="w-full pl-xl pr-md py-sm rounded-lg border border-outline-variant focus:border-primary focus:ring-1 focus:ring-primary/10 focus:outline-none font-body-sm text-body-sm bg-surface"
              />
            </div>
          </div>

          {/* Price Range */}
          <div>
            <label className="font-label-md text-label-md text-on-surface-variant block mb-sm">
              Price Range
            </label>
            <div className="flex gap-sm items-center">
              <input
                name="minPrice"
                type="number"
                min="0"
                value={filters.minPrice}
                onChange={handleChange}
                placeholder="Min"
                className="w-full px-sm py-sm rounded-lg border border-outline-variant font-body-sm text-body-sm bg-surface focus:outline-none focus:border-primary"
              />
              <span className="text-outline shrink-0">—</span>
              <input
                name="maxPrice"
                type="number"
                min="0"
                value={filters.maxPrice}
                onChange={handleChange}
                placeholder="Max"
                className="w-full px-sm py-sm rounded-lg border border-outline-variant font-body-sm text-body-sm bg-surface focus:outline-none focus:border-primary"
              />
            </div>
          </div>

          {/* Property Type checkboxes */}
          <div>
            <label className="font-label-md text-label-md text-on-surface-variant block mb-sm">
              Property Type
            </label>
            <div className="space-y-xs">
              {PROPERTY_TYPES.filter(Boolean).map((t) => (
                <label
                  key={t}
                  className="flex items-center gap-sm cursor-pointer py-xs px-sm hover:bg-surface-container rounded-md transition-colors"
                >
                  <input
                    type="radio"
                    name="propertyType"
                    value={t}
                    checked={filters.propertyType === t}
                    onChange={handleChange}
                    className="rounded border-outline-variant text-secondary focus:ring-secondary"
                  />
                  <span className="font-body-sm text-body-sm">{t}</span>
                </label>
              ))}
              <label className="flex items-center gap-sm cursor-pointer py-xs px-sm hover:bg-surface-container rounded-md transition-colors">
                <input
                  type="radio"
                  name="propertyType"
                  value=""
                  checked={filters.propertyType === ''}
                  onChange={handleChange}
                  className="rounded border-outline-variant text-secondary focus:ring-secondary"
                />
                <span className="font-body-sm text-body-sm">Any type</span>
              </label>
            </div>
          </div>

          {/* Purpose */}
          <div>
            <SelectField
              label="Purpose"
              name="listingPurpose"
              value={filters.listingPurpose}
              onChange={handleChange}
              options={PURPOSES.map((p) => ({
                value: p,
                label: p ? (p === 'rent' ? 'For rent' : 'For sale') : 'Any purpose',
              }))}
            />
          </div>
        </div>

        <Button type="submit" className="w-full mt-lg">
          Apply Filters
        </Button>
      </form>

      {/* CTA Banner */}
      <div className="bg-primary text-on-primary p-lg rounded-lg shadow-md relative overflow-hidden">
        <div className="relative z-10">
          <p className="font-display font-semibold text-h4 mb-sm">Got a property?</p>
          <p className="font-body-sm text-body-sm opacity-80 mb-lg">
            List your space and reach thousands of verified buyers.
          </p>
          <a
            href="/listings/new"
            className="block w-full bg-white text-primary font-button-text text-button-text py-sm rounded-lg hover:bg-surface-container transition-colors text-center"
          >
            List Property
          </a>
        </div>
        <div className="absolute -right-8 -bottom-8 opacity-10">
          <span className="material-symbols-outlined" style={{ fontSize: '100px' }}>
            apartment
          </span>
        </div>
      </div>
    </div>
  );
}
