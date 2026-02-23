// Email + PIN gate for Marvin Dashboard
// Only approved emails can set/access PIN

(function() {
  const ALLOWED_EMAILS = ['mrkhiggs@gmail.com'];
  const EMAIL_KEY = 'marvin_email_hash';
  const PIN_KEY = 'marvin_pin_hash';
  const UNLOCKED_KEY = 'marvin_unlocked';
  const STEP_KEY = 'marvin_auth_step';
  
  // Simple hash function
  const hash = async (str) => {
    const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(str));
    return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('');
  };
  
  // Check if locked
  const isLocked = () => {
    const unlocked = sessionStorage.getItem(UNLOCKED_KEY);
    return !unlocked;
  };
  
  // Create auth overlay
  const createAuthGate = async () => {
    const savedEmailHash = localStorage.getItem(EMAIL_KEY);
    const savedPinHash = localStorage.getItem(PIN_KEY);
    const step = sessionStorage.getItem(STEP_KEY) || 'email';
    
    // Remove any existing gate
    const existing = document.getElementById('auth-gate');
    if (existing) existing.remove();
    
    const div = document.createElement('div');
    div.id = 'auth-gate';
    
    if (!savedEmailHash || !savedPinHash) {
      // First time setup - need email + PIN
      div.innerHTML = `
        <div style="position:fixed;top:0;left:0;right:0;bottom:0;background:#0f172a;z-index:10000;display:flex;align-items:center;justify-content:center;">
          <div style="text-align:center;padding:2rem;max-width:400px;width:100%;">
            <div style="font-size:4rem;margin-bottom:1rem;">🔒</div>
            <h2 style="margin-bottom:0.5rem;">Marvin Dashboard</h2>
            <p style="color:#64748b;margin-bottom:1.5rem;font-size:0.875rem;">Secure Access Required</p>
            
            ${step === 'email' ? `
              <input type="email" id="email-input" placeholder="Enter your email" 
                style="font-size:1rem;padding:0.75rem 1rem;border-radius:8px;border:none;width:100%;margin-bottom:1rem;"
                autocomplete="email">
              <div id="email-error" style="color:#ef4444;margin-bottom:1rem;font-size:0.875rem;display:none;">Email not authorized</div>
            ` : `
              <div style="color:#22c55e;margin-bottom:1rem;font-size:0.875rem;">✓ Email verified</div>
              <input type="password" id="pin-input" placeholder="Create 6-digit PIN" maxlength="6" 
                style="font-size:1.5rem;padding:0.75rem 1rem;text-align:center;border-radius:8px;border:none;width:200px;letter-spacing:0.5em;"
                autocomplete="new-password" inputmode="numeric" pattern="[0-9]*">
              <div id="pin-error" style="color:#ef4444;margin-top:0.5rem;font-size:0.875rem;display:none;">PIN must be 6 digits</div>
            `}
            
            <div style="margin-top:2rem;color:#64748b;font-size:0.75rem;">
              Protected by Marvin AI
            </div>
          </div>
        </div>
      `;
      
      document.body.appendChild(div);
      
      if (step === 'email') {
        const emailInput = div.querySelector('#email-input');
        const emailError = div.querySelector('#email-error');
        emailInput.focus();
        
        emailInput.addEventListener('keydown', async (e) => {
          if (e.key === 'Enter') {
            const email = emailInput.value.toLowerCase().trim();
            
            if (!ALLOWED_EMAILS.includes(email)) {
              emailError.style.display = 'block';
              emailInput.value = '';
              setTimeout(() => { emailError.style.display = 'none'; }, 3000);
              return;
            }
            
            // Email valid - store hash and move to PIN step
            const emailHash = await hash(email);
            localStorage.setItem(EMAIL_KEY, emailHash);
            sessionStorage.setItem(STEP_KEY, 'pin');
            
            // Recreate gate for PIN step
            createAuthGate();
          }
        });
      } else {
        const pinInput = div.querySelector('#pin-input');
        const pinError = div.querySelector('#pin-error');
        pinInput.focus();
        
        pinInput.addEventListener('keydown', async (e) => {
          if (e.key === 'Enter') {
            const pin = pinInput.value;
            
            if (pin.length !== 6 || !/^\d{6}$/.test(pin)) {
              pinError.style.display = 'block';
              pinInput.value = '';
              setTimeout(() => { pinError.style.display = 'none'; }, 3000);
              return;
            }
            
            // PIN valid - store and unlock
            const pinHash = await hash(pin);
            localStorage.setItem(PIN_KEY, pinHash);
            sessionStorage.setItem(UNLOCKED_KEY, 'true');
            sessionStorage.removeItem(STEP_KEY);
            div.remove();
          }
        });
      }
    } else {
      // Returning user - need email + PIN to unlock
      div.innerHTML = `
        <div style="position:fixed;top:0;left:0;right:0;bottom:0;background:#0f172a;z-index:10000;display:flex;align-items:center;justify-content:center;">
          <div style="text-align:center;padding:2rem;max-width:400px;width:100%;">
            <div style="font-size:4rem;margin-bottom:1rem;">🔒</div>
            <h2 style="margin-bottom:0.5rem;">Marvin Dashboard</h2>
            <p style="color:#64748b;margin-bottom:1.5rem;font-size:0.875rem;">Enter credentials to continue</p>
            
            <input type="email" id="email-input" placeholder="Email" 
              style="font-size:1rem;padding:0.75rem 1rem;border-radius:8px;border:none;width:100%;margin-bottom:0.75rem;"
              autocomplete="email">
            <input type="password" id="pin-input" placeholder="6-digit PIN" maxlength="6" 
              style="font-size:1.5rem;padding:0.75rem 1rem;text-align:center;border-radius:8px;border:none;width:200px;letter-spacing:0.5em;"
              autocomplete="current-password" inputmode="numeric" pattern="[0-9]*">
            
            <div id="auth-error" style="color:#ef4444;margin-top:0.75rem;font-size:0.875rem;display:none;">Invalid email or PIN</div>
            
            <div style="margin-top:2rem;color:#64748b;font-size:0.75rem;">
              Use device autofill for biometric unlock
            </div>
          </div>
        </div>
      `;
      
      document.body.appendChild(div);
      
      const emailInput = div.querySelector('#email-input');
      const pinInput = div.querySelector('#pin-input');
      const authError = div.querySelector('#auth-error');
      emailInput.focus();
      
      const checkAuth = async () => {
        const email = emailInput.value.toLowerCase().trim();
        const pin = pinInput.value;
        
        if (!email || pin.length !== 6) return;
        
        const emailHash = await hash(email);
        const pinHash = await hash(pin);
        
        if (emailHash === savedEmailHash && pinHash === savedPinHash) {
          sessionStorage.setItem(UNLOCKED_KEY, 'true');
          div.remove();
        } else {
          authError.style.display = 'block';
          pinInput.value = '';
          setTimeout(() => { authError.style.display = 'none'; }, 3000);
        }
      };
      
      pinInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') checkAuth();
      });
    }
  };
  
  // Initialize
  if (isLocked()) {
    createAuthGate();
  }
})();
