
import "./Login.css";

function Login() {
  const handleGoogleLogin = () => {
    window.location.href = "/oauth2/authorization/google";
  };

  return (
    <div className="login-page">

      {/* Left Branding Section */}
      <section className="login-brand-panel">

        <div className="login-brand">
          <div className="login-brand-icon">E</div>
          <div>
            <h2>ESD ERP</h2>
            <span>Academic Management System</span>
          </div>
        </div>

        <div className="login-brand-content">
          <span className="eyebrow">Enterprise Software Development</span>

          <h1>Manage academics. Simplify education.</h1>

          <p>
            Welcome to the Academic ERP platform. Access course information,
            manage academic records, and stay connected with your academic
            environment.
          </p>

          <div className="login-features">
            <div className="login-feature">
              <span className="login-feature-icon">✓</span>
              Secure Google Authentication
            </div>

            <div className="login-feature">
              <span className="login-feature-icon">✓</span>
              Centralized Course Management
            </div>

            <div className="login-feature">
              <span className="login-feature-icon">✓</span>
              Role-Based Access Control
            </div>
          </div>
        </div>

        <div className="login-footer">
          © 2026 ESD Academic ERP. All rights reserved.
        </div>

      </section>

      {/* Right Login Section */}
      <section className="login-form-panel">

        <div className="login-card">

          <span className="login-card-label">Welcome Back</span>

          <h2>Sign in to your account</h2>

          <p className="login-card-description">
            Use your Google account to securely access the Academic ERP
            platform.
          </p>

          <button
            className="google-login-button"
            onClick={handleGoogleLogin}
          >
            <svg viewBox="0 0 48 48" aria-hidden="true">
              <path
                fill="#EA4335"
                d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
              />
              <path
                fill="#4285F4"
                d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.76 7.18l7.73 6C44.42 38.08 46.98 31.95 46.98 24.55z"
              />
              <path
                fill="#FBBC05"
                d="M10.53 28.59A14.4 14.4 0 0 1 9.75 24c0-1.59.27-3.12.76-4.59l-7.98-6.19A23.9 23.9 0 0 0 0 24c0 3.87.93 7.55 2.56 10.78l7.97-6.19z"
              />
              <path
                fill="#34A853"
                d="M24 48c6.48 0 11.93-2.13 15.91-5.8l-7.73-6c-2.15 1.45-4.92 2.3-8.18 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
              />
            </svg>

            Continue with Google
          </button>

          <div className="login-divider">
            SECURE ACCESS
          </div>

          <div className="login-security-note">
            <span>●</span>
            <p>
              Your account is protected through Google authentication and
              role-based access permissions.
            </p>
          </div>

          <div className="login-card-footer">
            ESD Course Management System
          </div>

        </div>

      </section>

    </div>
  );
}

export default Login;
