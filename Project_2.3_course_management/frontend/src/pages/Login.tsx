
function Login() {
  const handleGoogleLogin = () => {
    window.location.href = "/oauth2/authorization/google";
  };

  return (
    <div>
      <h1>ESD Course Management</h1>
      <p>Please sign in to continue.</p>

      <button onClick={handleGoogleLogin}>
        Sign in with Google
      </button>
    </div>
  );
}

export default Login;
