import { useState } from 'react';
import Button from '../ui/Button';
import InputField from '../ui/InputField';
import SelectField from '../ui/SelectField';

const PROPERTY_TYPES = ['Apartment', 'House', 'Studio'];
const PURPOSES = ['rent', 'sale'];

const EMPTY = {
  title: '',
  description: '',
  price: '',
  city: '',
  country: '',
  propertyType: 'Apartment',
  listingPurpose: 'rent',
  images: [''],
};

export default function PropertyForm({ initialValues, onSubmit, submitLabel = 'Publish Listing' }) {
  const [values, setValues] = useState(() => {
    const base = { ...EMPTY, ...initialValues };
    // Convert the old "images" string format to array format
    if (typeof base.images === 'string') {
      base.images = base.images
        .split(/[\n,]/)
        .map((u) => u.trim())
        .filter(Boolean);
      if (base.images.length === 0) base.images = [''];
    }
    return base;
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const handleImageChange = (idx, val) => {
    setValues((prev) => {
      const imgs = [...prev.images];
      imgs[idx] = val;
      return { ...prev, images: imgs };
    });
    setErrors((prev) => ({ ...prev, images: undefined }));
  };

  const addImage = () => {
    setValues((prev) => ({ ...prev, images: [...prev.images, ''] }));
  };

  const removeImage = (idx) => {
    setValues((prev) => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== idx),
    }));
  };

  const validate = () => {
    const next = {};
    if (values.title.trim().length < 3) next.title = 'Title must be at least 3 characters';
    if (values.description.trim().length < 10)
      next.description = 'Description must be at least 10 characters';
    if (values.price === '' || Number(values.price) < 0)
      next.price = 'Enter a valid, non-negative price';
    if (!values.city.trim()) next.city = 'City is required';
    if (!values.country.trim()) next.country = 'Country is required';

    const imageList = values.images.filter(Boolean);
    for (const url of imageList) {
      if (!/^https?:\/\//i.test(url)) {
        next.images = 'Each image must be a valid http(s) URL';
        break;
      }
    }

    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError('');
    if (!validate()) return;

    const payload = {
      title: values.title.trim(),
      description: values.description.trim(),
      price: Number(values.price),
      location: { city: values.city.trim(), country: values.country.trim() },
      propertyType: values.propertyType,
      listingPurpose: values.listingPurpose,
      images: values.images.map((u) => u.trim()).filter(Boolean),
    };

    setSubmitting(true);
    try {
      await onSubmit(payload);
    } catch (err) {
      setFormError(err.message || 'Failed to save listing. Please try again.');
      if (err.fieldErrors) setErrors((prev) => ({ ...prev, ...err.fieldErrors }));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-surface-container-lowest rounded-xl p-lg md:p-2xl border border-outline-variant/30 shadow-sm">
      <form onSubmit={handleSubmit} className="space-y-xl">
        {formError && (
          <div className="bg-error-container/30 border border-error/30 rounded-lg px-lg py-md flex items-center gap-sm">
            <span className="material-symbols-outlined text-error text-[20px]">error</span>
            <p className="font-body-sm text-body-sm text-error">{formError}</p>
          </div>
        )}

        {/* Basic Info */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-lg">
          <div className="md:col-span-2">
            <InputField
              label="Property Title"
              name="title"
              value={values.title}
              onChange={handleChange}
              error={errors.title}
              required
              placeholder="e.g. Modern Penthouse with Skyline View"
            />
          </div>
          <div className="md:col-span-2">
            <InputField
              label="Description"
              name="description"
              as="textarea"
              rows={4}
              value={values.description}
              onChange={handleChange}
              error={errors.description}
              required
              placeholder="Describe the unique features, neighborhood, and amenities..."
            />
          </div>

          <div>
            <label className="font-label-md text-label-md text-on-surface-variant block mb-xs">
              Price (USD) <span className="text-error">*</span>
            </label>
            <div className="relative">
              <span className="absolute left-md top-1/2 -translate-y-1/2 text-on-surface-variant font-body-md">
                $
              </span>
              <input
                name="price"
                type="number"
                min="0"
                value={values.price}
                onChange={handleChange}
                placeholder="0.00"
                className={`w-full bg-surface border rounded-lg pl-xl pr-md py-sm font-body-md text-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/10 focus:border-primary transition-all ${
                  errors.price ? 'border-error' : 'border-outline-variant'
                }`}
              />
            </div>
            {errors.price && (
              <p className="flex items-center gap-xs font-body-sm text-body-sm text-error mt-xs">
                <span className="material-symbols-outlined text-[16px]">error</span>
                {errors.price}
              </p>
            )}
          </div>

          <div>
            <SelectField
              label="Listing Purpose"
              name="listingPurpose"
              value={values.listingPurpose}
              onChange={handleChange}
              options={PURPOSES.map((p) => ({
                value: p,
                label: p === 'rent' ? 'For Rent' : 'For Sale',
              }))}
            />
          </div>

          <div>
            <InputField
              label="City"
              name="city"
              value={values.city}
              onChange={handleChange}
              error={errors.city}
              required
              placeholder="e.g. Douala"
            />
          </div>
          <div>
            <InputField
              label="Country"
              name="country"
              value={values.country}
              onChange={handleChange}
              error={errors.country}
              required
              placeholder="e.g. Cameroon"
            />
          </div>

          <div className="md:col-span-2">
            <SelectField
              label="Property Type"
              name="propertyType"
              value={values.propertyType}
              onChange={handleChange}
              options={PROPERTY_TYPES.map((t) => ({ value: t, label: t }))}
            />
          </div>
        </div>

        {/* Images */}
        <div className="border-t border-outline-variant/30 pt-xl">
          <label className="font-label-md text-label-md text-on-surface-variant block mb-md">
            Property Images
          </label>
          <div className="space-y-sm" id="imageInputs">
            {values.images.map((url, idx) => (
              <div key={idx} className="flex gap-sm items-center group">
                <input
                  type="url"
                  value={url}
                  onChange={(e) => handleImageChange(idx, e.target.value)}
                  placeholder="https://image-url.com/photo.jpg"
                  className="flex-grow bg-surface border border-outline-variant rounded-lg px-md py-sm font-body-md text-body-md focus:outline-none focus:ring-2 focus:ring-primary/10 focus:border-primary transition-all"
                />
                {values.images.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeImage(idx)}
                    className="p-sm text-error opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <span className="material-symbols-outlined">delete</span>
                  </button>
                )}
              </div>
            ))}
          </div>
          {errors.images && (
            <p className="flex items-center gap-xs font-body-sm text-body-sm text-error mt-xs">
              <span className="material-symbols-outlined text-[16px]">error</span>
              {errors.images}
            </p>
          )}
          <button
            type="button"
            onClick={addImage}
            className="mt-md flex items-center gap-xs text-secondary font-button-text text-button-text hover:underline underline-offset-4"
          >
            <span className="material-symbols-outlined text-[18px]">add_circle</span>
            Add another image
          </button>
        </div>

        {/* Actions */}
        <div className="flex flex-col md:flex-row justify-end items-center gap-md pt-xl border-t border-outline-variant/30">
          <Button type="submit" loading={submitting} className="w-full md:w-auto px-2xl">
            {submitLabel}
          </Button>
        </div>
      </form>
    </div>
  );
}
