import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/useAuth';
import { getErrorMessage, getFieldErrors } from '../utils/errors';

const HERO_IMG =
  'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=900&auto=format&fit=crop&q=80';

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || '/';

  const [values, setValues] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [showPw, setShowPw] = useState(false);

  const handleChange = (e) => {
    setValues((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setErrors((prev) => ({ ...prev, [e.target.name]: undefined }));
    setFormError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError('');
    setSubmitting(true);
    try {
      await login(values);
      navigate(from, { replace: true });
    } catch (err) {
      setFormError(getErrorMessage(err));
      setErrors(getFieldErrors(err));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="flex min-h-[calc(100vh-120px)] w-full">
      {/* Left panel: visual anchor */}
      <section className="hidden lg:flex lg:w-1/2 relative bg-primary-container overflow-hidden">
        <div className="absolute inset-0 bg-primary/30 z-10" />
        <img
          src={HERO_IMG}
          alt="Luxury property interior"
          className="absolute inset-0 object-cover w-full h-full"
          onError={(e) => { e.currentTarget.style.display = 'none'; }}
        />
        <div className="absolute bottom-3xl left-2xl z-20 max-w-md">
          <h1 className="font-display font-bold text-h1 text-white mb-md leading-tight">
            Secure Your Next Investment.
          </h1>
          <p className="font-body-lg text-body-lg text-white opacity-80">
            Streamlined property management for the modern portfolio holder.
          </p>
        </div>
        <div className="absolute top-xl left-xl z-20">
          <span className="font-display font-extrabold text-h3 text-white tracking-tight">
            PropSpace
          </span>
        </div>
      </section>

      {/* Right panel: login form */}
      <section className="w-full lg:w-1/2 flex items-center justify-center p-gutter md:p-3xl bg-surface-container-lowest">
        <div className="w-full max-w-md">
          <header className="mb-xl">
            <h2 className="font-display font-bold text-h2 text-primary mb-xs">Welcome Back</h2>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Access your PropSpace dashboard to manage your properties.
            </p>
          </header>

          <form onSubmit={handleSubmit} className="space-y-lg">
            {formError && (
              <div className="bg-error-container/30 border border-error/30 rounded-lg px-lg py-md flex items-center gap-sm">
                <span className="material-symbols-outlined text-error text-[20px]">error</span>
                <p className="font-body-sm text-body-sm text-error">{formError}</p>
              </div>
            )}

            {/* Email */}
            <div>
              <label
                htmlFor="email"
                className="block font-label-md text-label-md text-on-surface-variant mb-xs"
              >
                Email Address
              </label>
              <input
                id="email"
                name="email"
                type="email"
                value={values.email}
                onChange={handleChange}
                placeholder="name@company.com"
                required
                autoComplete="email"
                className={`w-full px-md py-sm rounded-lg border bg-surface focus:outline-none focus:ring-2 focus:ring-primary/10 focus:border-primary transition-all font-body-md text-body-md ${
                  errors.email ? 'border-error' : 'border-outline-variant'
                }`}
              />
              {errors.email && (
                <p className="mt-xs font-body-sm text-body-sm text-error flex items-center gap-xs">
                  <span className="material-symbols-outlined text-[16px]">error</span>
                  {errors.email}
                </p>
              )}
            </div>

            {/* Password */}
            <div>
              <label
                htmlFor="password"
                className="block font-label-md text-label-md text-on-surface-variant mb-xs"
              >
                Password
              </label>
              <div className="relative">
                <input
                  id="password"
                  name="password"
                  type={showPw ? 'text' : 'password'}
                  value={values.password}
                  onChange={handleChange}
                  placeholder="••••••••"
                  required
                  autoComplete="current-password"
                  className={`w-full px-md py-sm rounded-lg border bg-surface focus:outline-none focus:ring-2 focus:ring-primary/10 focus:border-primary transition-all font-body-md text-body-md ${
                    errors.password ? 'border-error' : 'border-outline-variant'
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowPw((v) => !v)}
                  className="absolute right-md top-1/2 -translate-y-1/2 text-on-surface-variant hover:text-primary transition-colors"
                  aria-label={showPw ? 'Hide password' : 'Show password'}
                >
                  <span className="material-symbols-outlined text-[20px]">
                    {showPw ? 'visibility_off' : 'visibility'}
                  </span>
                </button>
              </div>
              {errors.password && (
                <p className="mt-xs font-body-sm text-body-sm text-error flex items-center gap-xs">
                  <span className="material-symbols-outlined text-[16px]">error</span>
                  {errors.password}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full bg-secondary text-on-secondary py-md rounded-lg font-button-text text-button-text hover:opacity-90 active:scale-[0.98] transition-all shadow-md disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-sm"
            >
              {submitting && (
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
              {submitting ? 'Logging in...' : 'Log In'}
            </button>
          </form>

          <footer className="mt-2xl text-center">
            <p className="font-body-md text-body-md text-on-surface-variant">
              Don&apos;t have an account?{' '}
              <Link
                to="/register"
                className="text-secondary font-bold hover:underline underline-offset-4 transition-all"
              >
                Sign up
              </Link>
            </p>
          </footer>
        </div>
      </section>
    </main>
  );
}
