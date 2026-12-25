const { useState, useEffect } = React;

const ALLOWED_USERS = ['verifymadu', 'captchaadmin', 'savsgroup'];

const ACCOUNT_HOLDERS = [
  'SARVAJITH N R (Age: 12) – Technician, Decision Maker, Founder',
  'ABHIJNA A (Age: 12) – Organiser, Decision Maker, Founder',
  'VAISHNAVI S (Age: 6) – Founding Member',
];

const CARDHOLDERS = ['Abhijna A', 'Vaishnavi S', 'Sarvajith N R'];

function TopBar({ currentPage, isAuthenticated, onNavigate, onLogout }) {
  return (
    <header className="topbar">
      <div className="topbar-inner">
        <div
          className="brand"
          onClick={() => onNavigate(isAuthenticated ? 'ecard' : 'login')}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter') onNavigate(isAuthenticated ? 'ecard' : 'login');
          }}
        >
          <span className="brand-mark">SGS</span>
          <span>SAV Group of Secrets</span>
        </div>

        {isAuthenticated && (
          <nav className="nav-links" aria-label="Main navigation">
            <button
              type="button"
              id="nav-ecard"
              className={`nav-btn ${currentPage === 'ecard' ? 'active' : ''}`}
              onClick={() => onNavigate('ecard')}
            >
              E-Card
            </button>
            <button
              type="button"
              id="nav-bluplay"
              className={`nav-btn ${currentPage === 'bluplay' ? 'active' : ''}`}
              onClick={() => onNavigate('bluplay')}
            >
              BluPlay
            </button>
            <button
              type="button"
              id="nav-verify"
              className={`nav-btn ${currentPage === 'verify' ? 'active' : ''}`}
              onClick={() => onNavigate('verify')}
            >
              Verify Token
            </button>
            <button
              type="button"
              id="nav-logout"
              className="nav-btn logout"
              onClick={onLogout}
            >
              Logout
            </button>
          </nav>
        )}
      </div>
    </header>
  );
}

function LoginPage({ onLoginSuccess }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    let normalizedUser = username.trim().toLowerCase();
    const normalizedPass = password.toLowerCase();

    if (normalizedUser.endsWith('@sav.group')) {
      normalizedUser = normalizedUser.replace('@sav.group', '');
    }

    if (ALLOWED_USERS.includes(normalizedUser) && normalizedPass === 'sav') {
      setError('');
      onLoginSuccess();
    } else {
      setError('Invalid username or password');
    }
  };

  return (
    <div className="page-shell narrow">
      <div className="surface-card">
        <div className="page-header centered">
          <h1 className="page-title">Please login to continue</h1>
          <p className="page-subtitle">SAV Group of Secrets (SGS) Member Portal</p>
        </div>

        <form className="form-stack" onSubmit={handleSubmit}>
          <div className="field">
            <label className="field-label" htmlFor="username">
              Username
            </label>
            <input
              id="username"
              type="text"
              className="field-input"
              placeholder="@sav.group"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
              autoComplete="username"
            />
            <span className="field-hint">@sav.group</span>
          </div>

          <div className="field">
            <label className="field-label" htmlFor="password">
              Password
            </label>
            <input
              id="password"
              type="password"
              className="field-input"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              autoComplete="current-password"
            />
          </div>

          {error && (
            <div id="error" className="alert alert-error" role="alert">
              {error}
            </div>
          )}

          <button id="login-submit" type="submit" className="btn btn-primary btn-full">
            Submit
          </button>
        </form>
      </div>
    </div>
  );
}

function ECardPage({ onNavigate }) {
  return (
    <div className="page-shell">
      <div className="surface-card">
        <div className="page-header">
          <h1 className="page-title">Welcome SAV Member</h1>
          <p className="page-subtitle">
            We are now <strong>SAV Group of Secrets (SGS)</strong>.
          </p>
        </div>

        <div className="ecard-visual" aria-label="SGS E-Card">
          <div className="ecard-top">
            <span className="ecard-org">SAV Group of Secrets (SGS)</span>
            <span className="ecard-status">Verified &amp; Secure</span>
          </div>
          <div className="ecard-number">2208 2013 2410 2013</div>
          <div className="ecard-meta">
            <div>
              <span className="ecard-meta-label">CVV (Password)</span>
              <span className="ecard-meta-value">201</span>
            </div>
            <div>
              <span className="ecard-meta-label">Valid From</span>
              <span className="ecard-meta-value">04/2026</span>
            </div>
            <div>
              <span className="ecard-meta-label">Valid To</span>
              <span className="ecard-meta-value">10/2026</span>
            </div>
          </div>
        </div>

        <div className="notice-box">
          <p>Please keep your card details safe and do not share them with others.</p>
          <p>This card is verified and secure.</p>
        </div>

        <div className="section-block">
          <h2 className="section-heading">Account Holders</h2>
          <ul className="member-list">
            {ACCOUNT_HOLDERS.map((holder) => (
              <li key={holder} className="member-item">
                {holder}
              </li>
            ))}
          </ul>
        </div>

        <div className="section-block">
          <button
            id="go-to-bluplay"
            type="button"
            className="btn btn-primary"
            onClick={() => onNavigate('bluplay')}
          >
            I want to go to BluPlay
          </button>
        </div>

        <div className="section-block">
          <h2 className="section-heading">Made by</h2>
          <ul className="member-list">
            <li className="member-item">Technician, SAV Group of Secrets</li>
            <li className="member-item">SAV Group of Secrets Technical Group</li>
          </ul>
        </div>

        <footer className="card-footer">
          <p>Let&apos;s keep our secrets safe and move forward!</p>
          <p>
            Regards,
            <br />
            <strong>SAV Group of Secrets</strong>
          </p>
        </footer>
      </div>
    </div>
  );
}

function BluPlayPage({ onNavigate }) {
  return (
    <div className="page-shell">
      <div className="surface-card">
        <div className="page-header centered">
          <h1 className="page-title">🎮 Welcome to BluPlay!</h1>
          <p className="page-subtitle">
            BluPlay is a platform specifically for SAV Group of Secrets (SGS) games.
          </p>
        </div>

        <ul className="action-list">
          <li className="action-item">
            <p className="action-text">Are you bored? Explore fun activities and games!</p>
            <a
              id="play-now-link"
              href="https://neal.fun"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              Play Now
            </a>
          </li>

          <li className="action-item">
            <p className="action-text">Get verification for SGS secret games.</p>
            <button
              id="bluplay-verify-btn"
              type="button"
              className="btn btn-secondary"
              onClick={() => onNavigate('verify')}
            >
              Verify
            </button>
          </li>
        </ul>

        <footer className="card-footer">
          <p>Thank you for using this website.</p>
          <p>Made by Technician at SGS</p>
          <p>
            <strong>
              Regards,
              <br />
              SAV Group of Secrets
            </strong>
          </p>
        </footer>
      </div>
    </div>
  );
}

function VerifyTokenPage() {
  const [game, setGame] = useState('');
  const [name, setName] = useState('');
  const [card, setCard] = useState('');
  const [cvv, setCvv] = useState('');
  const [date, setDate] = useState('');
  const [status, setStatus] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (card === '2013' && cvv === '201' && (date === '10/26' || date === '10/2026')) {
      const now = new Date();
      const timestamp = now.toLocaleString();

      const content = `Timestamp of creation of .txt file: ${timestamp}

Name of the game: ${game}
Name of the cardholder: ${name}
Last 4 digits of card number: ${card}
CVV: ${cvv}
Valid until: ${date}

Congratulations, you've successfully submitted the details. Show this file to the Technician to allow to playing room.
`;

      const blob = new Blob([content], { type: 'text/plain' });
      const link = document.createElement('a');
      link.href = URL.createObjectURL(blob);
      link.download = 'BluPlay_Verification.txt';
      link.click();
      URL.revokeObjectURL(link.href);

      setStatus({
        type: 'success',
        message: 'Verification successful! File downloaded.',
      });
    } else {
      setStatus({
        type: 'error',
        message: 'Verification failed! Incorrect details.',
      });
    }
  };

  return (
    <div className="page-shell narrow">
      <div className="surface-card">
        <div className="page-header">
          <h1 className="page-title">Welcome to BluPlay Verifications!</h1>
          <p className="page-subtitle">
            Use this portal to verify yourself as an SGS (SAV Group of Secrets) member and get a
            token for secret games of SGS.
          </p>
        </div>

        <form className="form-stack" onSubmit={handleSubmit}>
          <div className="field">
            <label className="field-label" htmlFor="game">
              Name of the game:
            </label>
            <input
              id="game"
              type="text"
              className="field-input"
              value={game}
              onChange={(e) => setGame(e.target.value)}
              required
            />
          </div>

          <div className="field">
            <label className="field-label" htmlFor="name">
              Name of the cardholder:
            </label>
            <select
              id="name"
              className="field-select"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            >
              <option value="">Select</option>
              {CARDHOLDERS.map((holder) => (
                <option key={holder} value={holder}>
                  {holder}
                </option>
              ))}
            </select>
          </div>

          <div className="field">
            <label className="field-label" htmlFor="card">
              Last 4 digits of card number:
            </label>
            <input
              id="card"
              type="text"
              className="field-input"
              maxLength={4}
              value={card}
              onChange={(e) => setCard(e.target.value)}
              required
            />
          </div>

          <div className="field">
            <label className="field-label" htmlFor="cvv">
              CVV:
            </label>
            <input
              id="cvv"
              type="text"
              className="field-input"
              maxLength={3}
              value={cvv}
              onChange={(e) => setCvv(e.target.value)}
              required
            />
          </div>

          <div className="field">
            <label className="field-label" htmlFor="date">
              Valid until:
            </label>
            <input
              id="date"
              type="text"
              className="field-input"
              placeholder="MM/YY or MM/YYYY"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              required
            />
          </div>

          {status && (
            <div
              id="verify-status"
              className={`alert ${status.type === 'success' ? 'alert-success' : 'alert-error'}`}
              role="alert"
            >
              {status.message}
            </div>
          )}

          <button id="verify-submit" type="submit" className="btn btn-primary btn-full">
            Submit
          </button>
        </form>
      </div>
    </div>
  );
}

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentPage, setCurrentPage] = useState('login');

  useEffect(() => {
    const titles = {
      login: 'Login | SAV Group of Secrets (SGS)',
      ecard: 'E-Card | SAV Group of Secrets (SGS)',
      bluplay: 'BluPlay | SAV Group of Secrets (SGS)',
      verify: 'BluPlay Verification | SAV Group of Secrets (SGS)',
    };
    document.title = titles[currentPage] || 'SAV Group of Secrets (SGS)';
  }, [currentPage]);

  const handleLoginSuccess = () => {
    setIsAuthenticated(true);
    setCurrentPage('ecard');
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setCurrentPage('login');
  };

  const handleNavigate = (page) => {
    if (!isAuthenticated && page !== 'login') {
      setCurrentPage('login');
      return;
    }
    setCurrentPage(page);
  };

  return (
    <>
      <TopBar
        currentPage={currentPage}
        isAuthenticated={isAuthenticated}
        onNavigate={handleNavigate}
        onLogout={handleLogout}
      />
      <main className="main-content">
        {currentPage === 'login' && <LoginPage onLoginSuccess={handleLoginSuccess} />}
        {currentPage === 'ecard' && <ECardPage onNavigate={handleNavigate} />}
        {currentPage === 'bluplay' && <BluPlayPage onNavigate={handleNavigate} />}
        {currentPage === 'verify' && <VerifyTokenPage />}
      </main>
    </>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
