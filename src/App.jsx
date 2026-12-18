
import { BookingsPage, AvailabilityPage } from "./Bookings";
import { useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  useNavigate,
  useLocation,
} from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Eye,
  EyeOff,
  X,
  Camera,
} from "lucide-react";
import "./App.css";

function LandingPage() {
  const navigate = useNavigate();

  return (
    <main className="landing">
      <nav className="navbar">
        <div className="logo">creators<span>.app</span></div>
        <div className="nav-actions">
          <button className="login-btn" onClick={() => navigate("/login")}>
            Sign In
          </button>
          <button className="join-btn" onClick={() => navigate("/login")}>
            Join as a Creator
          </button>
        </div>
      </nav>

      <section className="hero">
        <span className="eyebrow">PLACEHOLDER EYEBROW TEXT</span>
        <h1>Lo-Fi Dummy Headline Goes<br />Here</h1>
        <p>
          Placeholder supporting copy for the dummy landing page.
          This text stands in for real messaging until content is finalized.
        </p>
        <div className="hero-actions">
          <button className="primary-btn" onClick={() => navigate("/login")}>
            Get Started <ArrowRight size={16} />
          </button>
          <button className="learn-btn" onClick={() => navigate("/login")}>
            Learn More
          </button>
        </div>
        <div className="hero-image-placeholder">IMAGE PLACEHOLDER</div>
      </section>
    </main>
  );
}

function LoginPage() {
  const navigate = useNavigate();
  const [method, setMethod] = useState("email");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  function continueLogin() {
    if (method === "email") {
      if (!email.trim() || !email.includes("@")) {
        alert("Please enter a valid email address.");
        return;
      }

      navigate(
        email.toLowerCase() === "aanya@example.com"
          ? "/password"
          : "/create-password",
        { state: { email } }
      );
    } else {
      if (phone.trim().length < 10) {
        alert("Please enter a valid mobile number.");
        return;
      }

      navigate("/otp", { state: { phone } });
    }
  }

  return (
    <main className="auth-page">
      <button className="close-auth" onClick={() => navigate("/")}>
        <X size={20} />
      </button>

      <div className="auth-card">
        <div className="auth-heading">
          <div className="logo">creators<span>.app</span></div>
          <h2>Welcome to Creators.app</h2>
          <p>Please sign in or sign up below.</p>
        </div>

        <div className="auth-tabs">
          <button
            className={method === "email" ? "active" : ""}
            onClick={() => setMethod("email")}
          >
            Email
          </button>
          <button
            className={method === "mobile" ? "active" : ""}
            onClick={() => setMethod("mobile")}
          >
            Use Mobile Number
          </button>
        </div>

        {method === "email" ? (
          <input
            className="auth-input"
            type="email"
            placeholder="you@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        ) : (
          <input
            className="auth-input"
            type="tel"
            placeholder="Enter mobile number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
        )}

        <button className="primary-btn full-width" onClick={continueLogin}>
          Continue with {method === "email" ? "Email" : "Mobile Number"}
        </button>

        <div className="separator">OR</div>
        <button className="social-btn">G Continue with Google</button>
        <button className="social-btn">Sign in with Apple</button>
      </div>
    </main>
  );
}

function PasswordPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const email = location.state?.email || "aanya@example.com";
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  return (
    <main className="auth-page">
      <div className="auth-card">
        <button className="back-btn" onClick={() => navigate("/login")}>
          <ArrowLeft size={18} /> Back
        </button>

        <div className="auth-heading">
          <div className="account-email">
            {email} <button onClick={() => navigate("/login")}>Edit</button>
          </div>
          <h2>Enter your password</h2>
          <p>Welcome back! Enter your password to continue.</p>
        </div>

        <label>Password</label>
        <div className="password-wrap">
          <input
            className="auth-input"
            type={showPassword ? "text" : "password"}
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button onClick={() => setShowPassword(!showPassword)}>
            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        </div>

        <div className="forgot-row">
          <button onClick={() => navigate("/reset")}>Forgot password?</button>
        </div>

        <button
          className="primary-btn full-width"
          onClick={() =>
            password.length >= 6
              ? navigate("/dashboard", {
                  state: {
                    firstName: "Aanya",
                    lastName: "Sharma",
                    username: "aanya",
                  },
                })
              : alert("Enter a password of at least 6 characters.")
          }
        >
          Log In
        </button>
      </div>
    </main>
  );
}

function CreatePasswordPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const email = location.state?.email || "";
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");

  return (
    <main className="auth-page">
      <div className="auth-card">
        <button className="back-btn" onClick={() => navigate("/login")}>
          <ArrowLeft size={18} /> Back
        </button>

        <div className="auth-heading">
          <h2>Create your account</h2>
          <p>Create a password to get started with Creators.app.</p>
        </div>

        <label>Create password</label>
        <input
          className="auth-input"
          type="password"
          placeholder="Create a password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <p className="field-hint">Use at least 8 characters.</p>

        <label>Confirm password</label>
        <input
          className="auth-input"
          type="password"
          placeholder="Confirm your password"
          value={confirm}
          onChange={(e) => setConfirm(e.target.value)}
        />

        <button
          className="primary-btn full-width"
          onClick={() => {
            if (password.length < 8) {
              return alert("Password must be at least 8 characters.");
            }
            if (password !== confirm) {
              return alert("Passwords do not match.");
            }

            navigate("/profile", { state: { email } });
          }}
        >
          Continue
        </button>
      </div>
    </main>
  );
}

function OTPPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const phone = location.state?.phone || "";
  const [otp, setOtp] = useState("");

  return (
    <main className="auth-page">
      <div className="auth-card">
        <button className="back-btn" onClick={() => navigate("/login")}>
          <ArrowLeft size={18} /> Back
        </button>

        <div className="auth-heading">
          <h2>Verify your number</h2>
          <p>Enter the verification code sent to your mobile number.</p>
        </div>

        <label>Verification code</label>
        <input
          className="auth-input"
          inputMode="numeric"
          maxLength={6}
          placeholder="Enter 6-digit code"
          value={otp}
          onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
        />

        <button
          className="primary-btn full-width"
          onClick={() =>
            otp.length === 6
              ? navigate("/profile", { state: { phone } })
              : alert("Please enter a valid 6-digit code.")
          }
        >
          Verify
        </button>

        <p className="field-hint">Didn't receive a code? Resend code</p>
      </div>
    </main>
  );
}

function ResetPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("aanya@example.com");

  return (
    <main className="auth-page">
      <div className="auth-card">
        <button className="back-btn" onClick={() => navigate("/password")}>
          <ArrowLeft size={18} /> Back
        </button>

        <div className="auth-heading">
          <h2>Reset your password</h2>
          <p>Enter your email address to receive a reset link.</p>
        </div>

        <label>Email address</label>
        <input
          className="auth-input"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <button
          className="primary-btn full-width"
          onClick={() =>
            alert("If this email is registered, a reset link will be sent.")
          }
        >
          Send reset link
        </button>
      </div>
    </main>
  );
}


function ProfilePage() {
  const navigate = useNavigate();
  const location = useLocation();

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [username, setUsername] = useState("");
  const [photo, setPhoto] = useState("");
  const [photoError, setPhotoError] = useState("");
  const [errors, setErrors] = useState({});

  // Demo usernames that are already taken
  const takenUsernames = [
    "aanya",
    "admin",
    "support",
    "creator",
    "creators",
    "official"
  ];

  const cleanUsername = username.toLowerCase().replace(/[^a-z0-9._]/g, "");
  const isTaken = takenUsernames.includes(cleanUsername);

  const suggestions = cleanUsername.length >= 3
    ? [
        `${cleanUsername}official`,
        `${cleanUsername}_`,
        `${cleanUsername}01`
      ]
    : [];

  function handleUsernameChange(value) {
    const cleaned = value.toLowerCase().replace(/[^a-z0-9._]/g, "");
    setUsername(cleaned);
    setErrors(old => ({ ...old, username: "" }));
  }

  function handlePhotoChange(event) {
    const file = event.target.files?.[0];

    if (!file) return;

    setPhotoError("");
    setErrors(old => ({ ...old, photo: "" }));

    const allowedTypes = ["image/jpeg", "image/png", "image/webp"];

    if (!allowedTypes.includes(file.type)) {
      setPhoto("");
      setPhotoError("Please upload a JPG, PNG or WEBP image.");
      event.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setPhoto("");
      setPhotoError("Image size must be less than 5 MB.");
      event.target.value = "";
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      setPhoto(reader.result);
      setPhotoError("");
    };

    reader.onerror = () => {
      setPhoto("");
      setPhotoError("Upload failed. Please try another image.");
    };

    reader.readAsDataURL(file);
  }

  function continueProfile() {
    const newErrors = {};

    if (!firstName.trim()) {
      newErrors.firstName = "First name is required.";
    }

    if (!lastName.trim()) {
      newErrors.lastName = "Last name is required.";
    }

    if (!photo) {
      newErrors.photo = "Please upload a profile photo.";
    }

    if (cleanUsername.length < 3) {
      newErrors.username = "Username must contain at least 3 characters.";
    } else if (isTaken) {
      newErrors.username = "This username is already taken.";
    } else if (!/^[a-z0-9._]+$/.test(cleanUsername)) {
      newErrors.username = "Use only letters, numbers, dots and underscores.";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) return;

    navigate("/website-customization", {
      state: {
        firstName: firstName.trim(),
        lastName: lastName.trim(),
        username: cleanUsername,
        photo,
        email: location.state?.email,
        phone: location.state?.phone
      }
    });
  }

  return (
    <main className="auth-page">
      <div className="auth-card profile-card">

        <div className="auth-heading">
          <h2>Complete your profile</h2>
          <p>This is how fans will see you.</p>
        </div>

        <div className="avatar-upload">
          <label
            htmlFor="profile-photo"
            style={{
              position: "relative",
              width: "100px",
              height: "100px",
              borderRadius: "50%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              overflow: "hidden",
              cursor: "pointer",
              background: "#f3f0f5",
              border: "1px dashed #c8bfd0"
            }}
          >
            {photo ? (
              <img
                src={photo}
                alt="Profile preview"
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover"
                }}
              />
            ) : (
              <Camera size={28} />
            )}

            <span
              style={{
                position: "absolute",
                right: "2px",
                bottom: "2px",
                background: "#222",
                color: "#fff",
                width: "25px",
                height: "25px",
                borderRadius: "50%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center"
              }}
            >
              +
            </span>
          </label>

          <input
            id="profile-photo"
            type="file"
            accept="image/png,image/jpeg,image/webp"
            onChange={handlePhotoChange}
            style={{ display: "none" }}
          />

          <p style={{ fontSize: "12px", marginTop: "8px" }}>
            {photo ? "Change profile photo" : "Upload profile photo"}
          </p>

          <p style={{ fontSize: "11px", color: "#888" }}>
            JPG, PNG or WEBP · Max 5 MB
          </p>

          {(photoError || errors.photo) && (
            <p style={{ color: "#dc3545", fontSize: "12px" }}>
              {photoError || errors.photo}
            </p>
          )}
        </div>

        <div className="name-fields">
          <div>
            <label>First Name</label>
            <input
              className="auth-input"
              placeholder="First name"
              value={firstName}
              onChange={e => {
                setFirstName(e.target.value);
                setErrors(old => ({ ...old, firstName: "" }));
              }}
            />
            {errors.firstName && (
              <small style={{ color: "#dc3545" }}>{errors.firstName}</small>
            )}
          </div>

          <div>
            <label>Last Name</label>
            <input
              className="auth-input"
              placeholder="Last name"
              value={lastName}
              onChange={e => {
                setLastName(e.target.value);
                setErrors(old => ({ ...old, lastName: "" }));
              }}
            />
            {errors.lastName && (
              <small style={{ color: "#dc3545" }}>{errors.lastName}</small>
            )}
          </div>
        </div>

        <label>Username</label>

        <input
          className="auth-input"
          placeholder="Choose a username"
          value={username}
          onChange={e => handleUsernameChange(e.target.value)}
        />

        <p className="username-preview">
          creators.app/{cleanUsername || "username"}
        </p>

        {errors.username && (
          <p style={{ color: "#dc3545", fontSize: "12px" }}>
            {errors.username}
          </p>
        )}

        {isTaken && (
          <div style={{
            background: "#fff5f5",
            padding: "12px",
            borderRadius: "8px",
            marginTop: "8px"
          }}>
            <p style={{ color: "#dc3545", fontSize: "13px", margin: "0 0 8px" }}>
              This username is already taken. Try one of these:
            </p>

            <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
              {suggestions.map(item => (
                <button
                  key={item}
                  type="button"
                  onClick={() => handleUsernameChange(item)}
                  style={{
                    padding: "6px 10px",
                    border: "1px solid #ddd",
                    borderRadius: "6px",
                    background: "#fff",
                    cursor: "pointer"
                  }}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        )}

        <button
          className="primary-btn full-width"
          onClick={continueProfile}
        >
          Continue
        </button>

      </div>
    </main>
  );
}


function WebsiteCustomizationPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const profile = location.state || {};

  const firstName = profile.firstName || "Creator";
  const lastName = profile.lastName || "";
  const username = profile.username || "username";

  const [color, setColor] = useState("#D9468F");
  const [font, setFont] = useState("Inter");

  const colors = [
    "#D9468F",
    "#7C5CFC",
    "#2563EB",
    "#16A085",
    "#E58A32",
    "#222222",
  ];

  const fonts = ["Inter", "Georgia", "Arial"];

  function completeSetup() {
    navigate("/dashboard", {
      state: {
        ...profile,
        color,
        font,
      },
    });
  }

  return (
    <main className="website-setup-page">
      <header className="website-setup-header">
        <div className="logo">
          creators<span>.app</span>
        </div>

        <button className="skip-setup-btn" onClick={completeSetup}>
          Skip for now
        </button>
      </header>

      <div className="website-setup-content">
        <section className="website-editor">
          <div className="setup-step">FINAL STEP · WEBSITE SETUP</div>

          <h1>Make it yours.</h1>

          <p className="website-description">
            Customize your creator website. Choose a look that
            represents your personality.
          </p>

          <div className="customization-section">
            <h3>Choose your brand color</h3>
            <p>Select a color for your website.</p>

            <div className="color-options">
              {colors.map((item) => (
                <button
                  key={item}
                  type="button"
                  className={`color-option ${
                    color === item ? "selected" : ""
                  }`}
                  style={{ backgroundColor: item }}
                  onClick={() => setColor(item)}
                  aria-label={`Select ${item}`}
                  aria-pressed={color === item}
                />
              ))}
            </div>
          </div>

          <div className="customization-section">
            <h3>Choose your font</h3>
            <p>Select the typography for your website.</p>

            <div className="font-options">
              {fonts.map((item) => (
                <button
                  key={item}
                  type="button"
                  className={`font-option ${
                    font === item ? "selected" : ""
                  }`}
                  onClick={() => setFont(item)}
                  style={{ fontFamily: item }}
                  aria-pressed={font === item}
                >
                  {item}
                  {font === item && <span>✓</span>}
                </button>
              ))}
            </div>
          </div>

          <button
            className="primary-btn full-width"
            onClick={completeSetup}
          >
            Complete website setup →
          </button>

          <button
            className="website-skip-link"
            onClick={completeSetup}
          >
            I'll do this later
          </button>
        </section>

        <section className="website-preview-section">
          <div className="preview-label">LIVE WEBSITE PREVIEW</div>

          <div className="creator-preview">
            <div
              className="creator-preview-banner"
              style={{ backgroundColor: color }}
            >
              <div className="preview-avatar">
                {profile.photo ? (
                  <img
                    src={profile.photo}
                    alt={`${firstName} ${lastName}`}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      borderRadius: "50%",
                    }}
                  />
                ) : (
                  firstName.charAt(0).toUpperCase()
                )}
              </div>
            </div>

            <div
              className="creator-preview-content"
              style={{ fontFamily: font }}
            >
              <div className="preview-username">@{username}</div>

              <h2>
                {firstName} {lastName}
              </h2>

              <p>Creator · Influencer · Storyteller</p>

              <button
                className="preview-booking-btn"
                style={{ backgroundColor: color }}
              >
                Book a session
              </button>

              <div className="preview-links">
                <span>Instagram</span>
                <span>YouTube</span>
                <span>Contact</span>
              </div>
            </div>
          </div>

          <p className="preview-footnote">
            This is a preview of your creator website.
          </p>
        </section>
      </div>
    </main>
  );
}

function DashboardPage() {
  const navigate = useNavigate();
  const location = useLocation();

  const profile = location.state || {};

  const firstName = profile.firstName || "Aanya";
  const lastName = profile.lastName || "Sharma";
  const username = profile.username || "aanya";

  return (
    <main className="auth-page">
      <div className="auth-card">
        <div className="logo">creators<span>.app</span></div>

        <h2>Welcome, {firstName}!</h2>
        <p>
          Your profile setup is complete.
        </p>
        <p className="username-preview">@{username}</p>

        <button
          className="primary-btn full-width"
          onClick={() =>
            navigate("/bookings", {
              state: profile,
            })
          }
        >
          Go to Bookings
        </button>
      </div>
    </main>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/password" element={<PasswordPage />} />
        <Route path="/create-password" element={<CreatePasswordPage />} />
        <Route path="/otp" element={<OTPPage />} />
        <Route path="/reset" element={<ResetPage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/bookings" element={<BookingsPage />} />
        <Route path="/availability" element={<AvailabilityPage />} />
        <Route
          path="/website-customization"
          element={<WebsiteCustomizationPage />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
