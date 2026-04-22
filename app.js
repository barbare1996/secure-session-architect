/* =========================================================
   SECURE SESSION ARCHITECT - APPLICATION LOGIC
   ========================================================= */


/* ---------------------------------------------------------
   DOM SELECTION
   --------------------------------------------------------- */
const authSection       = document.getElementById('authSection');
const dashboardSection  = document.getElementById('dashboardSection');

const loginTab          = document.getElementById('loginTab');
const registerTab       = document.getElementById('registerTab');

const loginForm         = document.getElementById('loginForm');
const registerForm      = document.getElementById('registerForm');

const loginMessage      = document.getElementById('loginMessage');
const registerMessage   = document.getElementById('registerMessage');

const logoutBtn         = document.getElementById('logoutBtn');
const sessionStatus     = document.getElementById('sessionStatus');

const dashboardUsername = document.getElementById('dashboardUsername');
const dashboardEmail    = document.getElementById('dashboardEmail');

const authTitle         = document.getElementById('authTitle');
const authSubtitle      = document.querySelector('.auth__subtitle');

/* ---------------------------------------------------------
   EVENT LISTENERS
   --------------------------------------------------------- */
document.addEventListener('DOMContentLoaded', checkSession);

loginForm.addEventListener('submit', handleLogin);
registerForm.addEventListener('submit', handleRegister);

logoutBtn.addEventListener('click', logout);

loginTab.addEventListener('click', () => uiToggle('login'));
registerTab.addEventListener('click', () => uiToggle('register'));

document.querySelectorAll('.form__toggle-password').forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.preventDefault();
        togglePasswordVisibility(btn);
    });
});


/* ---------------------------------------------------------
   HELPERS
   --------------------------------------------------------- */
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const STORAGE_USERS_KEY   = 'ssa_users';
const STORAGE_SESSION_KEY = 'ssa_session';

function getUsers() {
    return JSON.parse(localStorage.getItem(STORAGE_USERS_KEY) || '[]');
}

function saveUsers(users) {
    localStorage.setItem(STORAGE_USERS_KEY, JSON.stringify(users));
}

function getSession() {
    return JSON.parse(sessionStorage.getItem(STORAGE_SESSION_KEY) || 'null');
}

function saveSession(user) {
    sessionStorage.setItem(STORAGE_SESSION_KEY, JSON.stringify(user));
}

function clearSession() {
    sessionStorage.removeItem(STORAGE_SESSION_KEY);
}

function showMessage(el, text, isSuccess = false) {
    el.textContent = text;
    el.className = 'form__message' + (isSuccess ? ' form__message--success' : '');
}

function clearMessage(el) {
    el.textContent = '';
    el.className = 'form__message';
}


/* ---------------------------------------------------------
   1. checkSession()
   --------------------------------------------------------- */
function checkSession() {
    const session = getSession();

    if (session) {
        // User is logged in — show dashboard
        authSection.hidden      = true;
        dashboardSection.hidden = false;

        dashboardUsername.textContent = session.name;
        dashboardEmail.textContent    = session.email;

        sessionStatus.textContent = session.name;
        logoutBtn.hidden          = false;
    } else {
        // No session — show auth
        authSection.hidden      = false;
        dashboardSection.hidden = true;

        sessionStatus.textContent = 'Guest';
        logoutBtn.hidden          = true;
    }
}


/* ---------------------------------------------------------
   2. handleRegister(event)
   --------------------------------------------------------- */
function handleRegister(event) {
    event.preventDefault();
    clearMessage(registerMessage);

    const name     = document.getElementById('registerName').value.trim();
    const email    = document.getElementById('registerEmail').value.trim();
    const password = document.getElementById('registerPassword').value;

    // --- Validation ---
    if (name.length < 2) {
        showMessage(registerMessage, 'სახელი უნდა შეიცავდეს მინიმუმ 2 სიმბოლოს.');
        return;
    }

    if (!email || !EMAIL_REGEX.test(email)) {
        showMessage(registerMessage, 'გთხოვ შეიყვანე სწორი ელ-ფოსტა.');
        return;
    }

    if (password.length < 8) {
        showMessage(registerMessage, 'პაროლი უნდა შეიცავდეს მინიმუმ 8 სიმბოლოს.');
        return;
    }

    if (!/[A-Z]/.test(password)) {
        showMessage(registerMessage, 'პაროლი უნდა შეიცავდეს მინიმუმ ერთ დიდ ასოს.');
        return;
    }

    if (!/[0-9]/.test(password)) {
        showMessage(registerMessage, 'პაროლი უნდა შეიცავდეს მინიმუმ ერთ ციფრს.');
        return;
    }

    if (!/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password)) {
        showMessage(registerMessage, 'პაროლი უნდა შეიცავდეს მინიმუმ ერთ სპეცსიმბოლოს (!@#$%...).');
        return;
    }

    // --- Check duplicate email ---
    const users = getUsers();
    const exists = users.some(u => u.email.toLowerCase() === email.toLowerCase());

    if (exists) {
        showMessage(registerMessage, 'ეს ელ-ფოსტა უკვე დარეგისტრირებულია.');
        return;
    }

    // --- Save new user ---
    const newUser = { name, email, password };
    users.push(newUser);
    saveUsers(users);

    showMessage(registerMessage, '✓ რეგისტრაცია წარმატებით დასრულდა! შეგიძლია შეხვიდე.', true);
    registerForm.reset();

    // Switch to login tab after short delay
    setTimeout(() => {
        uiToggle('login');
        clearMessage(registerMessage);
    }, 1800);
}


/* ---------------------------------------------------------
   3. handleLogin(event)
   --------------------------------------------------------- */
function handleLogin(event) {
    event.preventDefault();
    clearMessage(loginMessage);

    const email    = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPassword').value;

    // --- Validation ---
    if (!email || !password) {
        showMessage(loginMessage, 'გთხოვ შეავსე ყველა ველი.');
        return;
    }

    if (!EMAIL_REGEX.test(email)) {
        showMessage(loginMessage, 'გთხოვ შეიყვანე სწორი ელ-ფოსტა.');
        return;
    }

    const users = getUsers();

    if (users.length === 0) {
        showMessage(loginMessage, 'დარეგისტრირებული მომხმარებელი არ მოიძებნა. პირველად გაიარე რეგისტრაცია.');
        return;
    }

    // Find user — generic error message for security (don't reveal which field is wrong)
    const user = users.find(
        u => u.email.toLowerCase() === email.toLowerCase() && u.password === password
    );

    if (!user) {
        showMessage(loginMessage, 'ელ-ფოსტა ან პაროლი არასწორია.');
        return;
    }

    // --- Success ---
    saveSession({ name: user.name, email: user.email });
    loginForm.reset();
    clearMessage(loginMessage);
    checkSession();
}


/* ---------------------------------------------------------
   4. logout()
   --------------------------------------------------------- */
function logout() {
    clearSession();
    loginForm.reset();
    registerForm.reset();
    clearMessage(loginMessage);
    clearMessage(registerMessage);
    checkSession();
    uiToggle('login');
}


/* ---------------------------------------------------------
   5. uiToggle(target)
   --------------------------------------------------------- */
function uiToggle(target) {
    const isLogin = target === 'login';

    // Toggle forms
    loginForm.hidden    = !isLogin;
    registerForm.hidden = isLogin;

    // Toggle tab active state
    loginTab.classList.toggle('auth__tab--active', isLogin);
    registerTab.classList.toggle('auth__tab--active', !isLogin);

    // Accessibility
    loginTab.setAttribute('aria-selected', isLogin ? 'true' : 'false');
    registerTab.setAttribute('aria-selected', isLogin ? 'false' : 'true');

    // Update heading + subtitle
    if (isLogin) {
        authTitle.textContent    = 'Welcome Back';
        authSubtitle.textContent = 'Sign in to access your dashboard';
    } else {
        authTitle.textContent    = 'Create Account';
        authSubtitle.textContent = 'Register to get started';
    }

    // Clear any leftover messages
    clearMessage(loginMessage);
    clearMessage(registerMessage);
}


/* ---------------------------------------------------------
   6. togglePasswordVisibility(toggleButton)
   --------------------------------------------------------- */
function togglePasswordVisibility(toggleButton) {
    const targetId   = toggleButton.getAttribute('data-target');
    const input      = document.getElementById(targetId);
    const iconSpan   = toggleButton.querySelector('.form__toggle-icon');

    const isPassword = input.type === 'password';

    input.type       = isPassword ? 'text' : 'password';
    iconSpan.textContent = isPassword ? 'Hide' : 'Show';

    toggleButton.setAttribute(
        'aria-label',
        isPassword ? 'Hide password' : 'Show password'
    );
}
