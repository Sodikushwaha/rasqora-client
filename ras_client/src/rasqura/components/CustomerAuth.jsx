import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { API_URL } from "../api";

const CustomerAuth = ({ mode }) => {
  const isSignup = mode === "signup";
  const navigate = useNavigate();
  const location = useLocation();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [notice, setNotice] = useState(location.state?.message || "");

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setNotice("");

    if (isSignup && password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setSubmitting(true);

    try {
      const response = await fetch(
        `${API_URL}/customers/${isSignup ? "register" : "login"}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            ...(isSignup ? { fullName: fullName.trim() } : {}),
            email: email.trim(),
            password,
          }),
        }
      );
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Something went wrong. Please try again.");
      }

      if (isSignup) {
        navigate("/login", {
          replace: true,
          state: { message: "Your account is ready. Sign in to continue." },
        });
        return;
      }

      if (!data.token || !data.customer) {
        throw new Error("The server returned an incomplete sign-in response.");
      }

      localStorage.setItem("customerToken", data.token);
      localStorage.setItem("customer", JSON.stringify(data.customer));
      navigate("/", { replace: true });
    } catch (submitError) {
      setError(submitError.message || "Unable to connect. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="customerAuthPage">
      <section className="customerAuthCard">
        <Link className="customerAuthBrand" to="/">
          RasQora
        </Link>
        <span className="customerAuthEyebrow">
          {isSignup ? "JOIN RASQORA" : "WELCOME BACK"}
        </span>
        <h1>{isSignup ? "Create your account" : "Sign in to your account"}</h1>
        <p className="customerAuthIntro">
          {isSignup
            ? "Create an account to discover restaurants and enjoy your favourites."
            : "Sign in to continue discovering restaurants and dishes near you."}
        </p>

        {notice && (
          <p className="customerAuthNotice" role="status">
            {notice}
          </p>
        )}
        {error && (
          <p className="customerAuthError" role="alert">
            {error}
          </p>
        )}

        <form className="customerAuthForm" onSubmit={handleSubmit}>
          {isSignup && (
            <label>
              Full name
              <input
                type="text"
                name="fullName"
                value={fullName}
                onChange={(event) => setFullName(event.target.value)}
                placeholder="Your name"
                autoComplete="name"
                maxLength={100}
                required
              />
            </label>
          )}

          <label>
            Email address
            <input
              type="email"
              name="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="you@example.com"
              autoComplete="email"
              required
            />
          </label>

          <label>
            Password
            <input
              type="password"
              name="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder={isSignup ? "At least 8 characters" : "Your password"}
              autoComplete={isSignup ? "new-password" : "current-password"}
              minLength={isSignup ? 8 : undefined}
              required
            />
          </label>

          {isSignup && (
            <label>
              Confirm password
              <input
                type="password"
                name="confirmPassword"
                value={confirmPassword}
                onChange={(event) => setConfirmPassword(event.target.value)}
                placeholder="Enter your password again"
                autoComplete="new-password"
                minLength={8}
                required
              />
            </label>
          )}

          <button className="customerAuthSubmit" type="submit" disabled={submitting}>
            {submitting
              ? isSignup
                ? "Creating account..."
                : "Signing in..."
              : isSignup
                ? "Create account"
                : "Sign in"}
          </button>
        </form>

        <p className="customerAuthSwitch">
          {isSignup ? "Already have an account?" : "New to RasQora?"}{" "}
          <Link to={isSignup ? "/login" : "/signup"}>
            {isSignup ? "Sign in" : "Create an account"}
          </Link>
        </p>
        <Link className="customerAuthHome" to="/">
          Back to restaurants
        </Link>
      </section>
    </main>
  );
};

export default CustomerAuth;
