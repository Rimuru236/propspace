import { useState } from 'react';
import { useAuth } from '../context/useAuth';
import { authApi } from '../api/auth';
import { getErrorMessage, getFieldErrors } from '../utils/errors';

const PLACEHOLDER_AVATAR =
  'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="128" height="128" viewBox="0 0 128 128"%3E%3Ccircle cx="64" cy="64" r="64" fill="%23e5eeff"/%3E%3Ctext x="50%25" y="54%25" font-family="Inter" font-size="48" fill="%234f6073" text-anchor="middle" dy=".3em"%3E%3F%3C/text%3E%3C/svg%3E';

export default function AccountPage() {
  const { user, updateUser, logout } = useAuth();
  const [activeTab, setActiveTab] = useState('profile');

  const [profile, setProfile] = useState({
    username: user?.username || '',
    phone: user?.phone || '',
    avatarUrl: user?.avatarUrl || '',
  });
  const [profileErrors, setProfileErrors] = useState({});
  const [profileMessage, setProfileMessage] = useState('');
  const [profileError, setProfileError] = useState('');
  const [savingProfile, setSavingProfile] = useState(false);

  const [passwords, setPasswords] = useState({ currentPassword: '', newPassword: '' });
  const [passwordErrors, setPasswordErrors] = useState({});
  const [passwordMessage, setPasswordMessage] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [savingPassword, setSavingPassword] = useState(false);
  const [showSuccessBanner, setShowSuccessBanner] = useState(false);

  const handleProfileChange = (e) => {
    setProfile((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setProfileErrors((prev) => ({ ...prev, [e.target.name]: undefined }));
    setProfileMessage('');
  };

  const handleProfileSubmit = async (e) => {
    e.preventDefault();
    setProfileError('');
    setProfileMessage('');
    setSavingProfile(true);
    try {
      const res = await authApi.updateProfile(profile);
      updateUser(res.data.user);
      setProfileMessage('Profile updated successfully.');
    } catch (err) {
      setProfileError(getErrorMessage(err));
      setProfileErrors(getFieldErrors(err));
    } finally {
      setSavingProfile(false);
    }
  };

  const handlePasswordChange = (e) => {
    setPasswords((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setPasswordErrors((prev) => ({ ...prev, [e.target.name]: undefined }));
    setPasswordMessage('');
  };

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    setPasswordError('');
    setPasswordMessage('');

    if (passwords.newPassword.length < 8) {
      setPasswordErrors({ newPassword: 'New password must be at least 8 characters' });
      return;
    }

    setSavingPassword(true);
    try {
      await authApi.changePassword(passwords);
      setPasswordMessage('Password updated successfully.');
      setPasswords({ currentPassword: '', newPassword: '' });
      setShowSuccessBanner(true);
      setTimeout(() => setShowSuccessBanner(false), 5000);
    } catch (err) {
      setPasswordError(getErrorMessage(err));
      setPasswordErrors(getFieldErrors(err));
    } finally {
      setSavingPassword(false);
    }
  };

  const tabBtn = (tab, icon, label) => {
    const active = activeTab === tab;
    return (
      <button
        onClick={() => setActiveTab(tab)}
        className={`flex items-center gap-md px-md py-sm rounded-lg font-label-md text-label-md transition-all w-full text-left ${
          active
            ? 'bg-secondary-container text-on-secondary-container border-l-4 border-secondary'
            : 'text-on-surface-variant hover:bg-surface-container-low opacity-80 hover:opacity-100'
        }`}
      >
        <span className="material-symbols-outlined">{icon}</span>
        {label}
      </button>
    );
  };

  return (
    <main className="max-w-[1200px] mx-auto px-margin-desktop py-3xl">
      {/* Success Banner */}
      {showSuccessBanner && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-[60] w-full max-w-md px-md">
          <div className="bg-on-tertiary-container text-white flex items-center gap-md px-lg py-md rounded-xl shadow-lg border border-tertiary-fixed-dim">
            <span className="material-symbols-outlined">check_circle</span>
            <p className="font-label-md text-label-md">Password updated successfully.</p>
          </div>
        </div>
      )}

      <div className="flex flex-col md:flex-row gap-3xl">
        {/* Sidebar */}
        <aside className="w-full md:w-[280px] shrink-0">
          <div className="mb-xl">
            <h1 className="font-display font-bold text-h2 text-primary mb-xs">Settings</h1>
            <p className="font-body-sm text-body-sm text-on-surface-variant">Manage your account preferences</p>
          </div>
          <nav className="flex flex-col gap-sm">
            {tabBtn('profile', 'person', 'Profile')}
            {tabBtn('security', 'security', 'Security')}
            <hr className="my-md border-outline-variant opacity-30" />
            <button
              onClick={logout}
              className="flex items-center gap-md text-error hover:bg-error-container px-md py-sm rounded-lg transition-all mt-xl font-label-md text-label-md w-full text-left"
            >
              <span className="material-symbols-outlined">logout</span>
              Logout
            </button>
          </nav>
        </aside>

        {/* Content */}
        <section className="flex-grow">
          {/* Profile Tab */}
          {activeTab === 'profile' && (
            <div className="space-y-xl">
              <div className="bg-surface-container-lowest p-2xl rounded-xl shadow-sm border border-outline-variant/10">
                <h3 className="font-display font-semibold text-h4 text-primary mb-xl">Profile Information</h3>

                {profileMessage && (
                  <div className="bg-on-tertiary-container/10 border border-tertiary-fixed-dim/30 rounded-lg px-lg py-md flex items-center gap-sm mb-xl">
                    <span className="material-symbols-outlined text-on-tertiary-container text-[20px]">check_circle</span>
                    <p className="font-body-sm text-body-sm text-on-tertiary-container">{profileMessage}</p>
                  </div>
                )}
                {profileError && (
                  <div className="bg-error-container/30 border border-error/30 rounded-lg px-lg py-md flex items-center gap-sm mb-xl">
                    <span className="material-symbols-outlined text-error text-[20px]">error</span>
                    <p className="font-body-sm text-body-sm text-error">{profileError}</p>
                  </div>
                )}

                <form onSubmit={handleProfileSubmit}>
                  <div className="flex flex-col md:flex-row items-start gap-2xl mb-xl">
                    {/* Avatar */}
                    <div className="relative group shrink-0">
                      <img
                        src={profile.avatarUrl || user?.avatarUrl || PLACEHOLDER_AVATAR}
                        alt="Profile preview"
                        onError={(e) => { e.currentTarget.src = PLACEHOLDER_AVATAR; }}
                        className="w-32 h-32 rounded-xl object-cover shadow-md"
                      />
                    </div>

                    {/* Form Fields */}
                    <div className="flex-grow grid grid-cols-1 md:grid-cols-2 gap-lg w-full">
                      <div>
                        <label className="font-label-md text-label-md text-on-surface-variant block mb-xs">
                          Email Address
                        </label>
                        <input
                          type="email"
                          value={user?.email || ''}
                          readOnly
                          className="w-full bg-surface-container border border-outline-variant rounded-lg px-md py-sm font-body-md text-on-surface-variant cursor-not-allowed opacity-70"
                        />
                      </div>
                      <div>
                        <label className="font-label-md text-label-md text-on-surface-variant block mb-xs">
                          Username
                        </label>
                        <input
                          name="username"
                          type="text"
                          value={profile.username}
                          onChange={handleProfileChange}
                          className={`w-full bg-surface border rounded-lg px-md py-sm font-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/10 focus:border-primary transition-all ${
                            profileErrors.username ? 'border-error' : 'border-outline-variant'
                          }`}
                        />
                        {profileErrors.username && (
                          <p className="font-body-sm text-body-sm text-error mt-xs">{profileErrors.username}</p>
                        )}
                      </div>
                      <div className="md:col-span-2">
                        <label className="font-label-md text-label-md text-on-surface-variant block mb-xs">
                          Phone Number
                        </label>
                        <input
                          name="phone"
                          type="tel"
                          value={profile.phone}
                          onChange={handleProfileChange}
                          placeholder="+237 6 00 00 00 00"
                          className={`w-full bg-surface border rounded-lg px-md py-sm font-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/10 focus:border-primary transition-all ${
                            profileErrors.phone ? 'border-error' : 'border-outline-variant'
                          }`}
                        />
                      </div>
                      <div className="md:col-span-2">
                        <label className="font-label-md text-label-md text-on-surface-variant block mb-xs">
                          Avatar URL
                        </label>
                        <input
                          name="avatarUrl"
                          type="url"
                          value={profile.avatarUrl}
                          onChange={handleProfileChange}
                          placeholder="https://example.com/avatar.png"
                          className={`w-full bg-surface border rounded-lg px-md py-sm font-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/10 focus:border-primary transition-all ${
                            profileErrors.avatarUrl ? 'border-error' : 'border-outline-variant'
                          }`}
                        />
                      </div>
                      <div className="md:col-span-2 flex justify-end pt-md">
                        <button
                          type="submit"
                          disabled={savingProfile}
                          className="bg-secondary text-on-secondary font-button-text text-button-text px-xl py-md rounded-lg shadow-sm hover:opacity-90 active:scale-95 transition-all disabled:opacity-50 flex items-center gap-sm"
                        >
                          {savingProfile && (
                            <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                            </svg>
                          )}
                          Save Changes
                        </button>
                      </div>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          )}

          {/* Security Tab */}
          {activeTab === 'security' && (
            <div className="space-y-xl">
              <div className="bg-surface-container-lowest p-2xl rounded-xl shadow-sm border border-outline-variant/10">
                <h3 className="font-display font-semibold text-h4 text-primary mb-xl">Update Password</h3>

                {passwordMessage && (
                  <div className="bg-on-tertiary-container/10 border border-tertiary-fixed-dim/30 rounded-lg px-lg py-md flex items-center gap-sm mb-xl">
                    <span className="material-symbols-outlined text-on-tertiary-container text-[20px]">check_circle</span>
                    <p className="font-body-sm text-body-sm text-on-tertiary-container">{passwordMessage}</p>
                  </div>
                )}
                {passwordError && (
                  <div className="bg-error-container/30 border border-error/30 rounded-lg px-lg py-md flex items-center gap-sm mb-xl">
                    <span className="material-symbols-outlined text-error text-[20px]">error</span>
                    <p className="font-body-sm text-body-sm text-error">{passwordError}</p>
                  </div>
                )}

                <form onSubmit={handlePasswordSubmit} className="max-w-md space-y-lg">
                  <div>
                    <label className="font-label-md text-label-md text-on-surface-variant block mb-xs">
                      Current Password
                    </label>
                    <input
                      name="currentPassword"
                      type="password"
                      value={passwords.currentPassword}
                      onChange={handlePasswordChange}
                      placeholder="••••••••"
                      required
                      className={`w-full bg-surface border rounded-lg px-md py-sm font-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/10 focus:border-primary transition-all ${
                        passwordErrors.currentPassword ? 'border-error' : 'border-outline-variant'
                      }`}
                    />
                    {passwordErrors.currentPassword && (
                      <p className="font-body-sm text-body-sm text-error mt-xs">{passwordErrors.currentPassword}</p>
                    )}
                  </div>

                  <div className="pt-md border-t border-outline-variant/10">
                    <label className="font-label-md text-label-md text-on-surface-variant block mb-xs">
                      New Password
                    </label>
                    <input
                      name="newPassword"
                      type="password"
                      value={passwords.newPassword}
                      onChange={handlePasswordChange}
                      placeholder="At least 8 characters"
                      required
                      className={`w-full bg-surface border rounded-lg px-md py-sm font-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/10 focus:border-primary transition-all ${
                        passwordErrors.newPassword ? 'border-error' : 'border-outline-variant'
                      }`}
                    />
                    {passwordErrors.newPassword && (
                      <p className="font-body-sm text-body-sm text-error mt-xs">{passwordErrors.newPassword}</p>
                    )}
                  </div>

                  <div className="flex justify-start pt-md">
                    <button
                      type="submit"
                      disabled={savingPassword}
                      className="bg-secondary text-on-secondary font-button-text text-button-text px-xl py-md rounded-lg shadow-sm hover:opacity-90 active:scale-95 transition-all disabled:opacity-50 flex items-center gap-sm"
                    >
                      {savingPassword && (
                        <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                        </svg>
                      )}
                      Update Password
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
