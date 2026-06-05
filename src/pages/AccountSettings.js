import React from 'react';

/* Camera icon SVG inline */
const CameraIcon = () => (
  <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 15.2a3.2 3.2 0 1 0 0-6.4 3.2 3.2 0 0 0 0 6.4z" />
    <path d="M9 2L7.17 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2h-3.17L15 2H9zm3 15a5 5 0 1 1 0-10 5 5 0 0 1 0 10z" />
  </svg>
);

/* Placeholder avatar using initials */
const AvatarPlaceholder = () => (
  <div
    style={{
      width: 56,
      height: 56,
      borderRadius: '50%',
      background: '#D0C4F0',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: 20,
      fontWeight: 700,
      color: '#6C31E3',
      fontFamily: 'DM Sans, sans-serif',
    }}
  >
    M
  </div>
);

function AccountSettings() {
  return (
    <div className="screen account-screen">
      <div className="account-header">
        <h2 className="account-title">Account Settings</h2>

        <div className="profile-row">
          <div className="avatar-wrapper">
            <AvatarPlaceholder />
            <div className="avatar-badge">
              <CameraIcon />
            </div>
          </div>

          <div className="profile-info">
            <p className="profile-name">Marry Doe</p>
            <p className="profile-email">Marry@Gmail.Com</p>
          </div>
        </div>

        <p className="profile-bio">
          Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam
          Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam
          Erat, Sed Diam
        </p>
      </div>

      <div className="account-body" />
    </div>
  );
}

export default AccountSettings;
