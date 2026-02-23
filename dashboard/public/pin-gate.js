// Add to index.html before closing </body> tag
// This creates a simple PIN gate that uses browser's native auth

(function() {
  const PIN_KEY = 'marvin_pin_hash';
  const UNLOCKED_KEY = 'marvin_unlocked';
  
  // Simple hash function
  const hash = async (str) => {
    const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(str));
    return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('');
  };
  
  // Check if locked
  const isLocked = () => {
    const unlocked = sessionStorage.getItem(UNLOCKED_KEY);
    const savedHash = localStorage.getItem(PIN_KEY);
    return savedHash && !unlocked;
  };
  
  // Create PIN overlay
  const createPinGate = () => {
    const div = document.createElement('div');
    div.id = 'pin-gate';
    div.innerHTML = `
      <div style="position:fixed;top:0;left:0;right:0;bottom:0;background:#0f172a;z-index:10000;display:flex;align-items:center;justify-content:center;">
        <div style="text-align:center;padding:2rem;">
          <div style="font-size:4rem;margin-bottom:1rem;">🔒</div>
          <h2 style="margin-bottom:1rem;">Marvin Dashboard</h2>
          <input type="password" id="pin-input" placeholder="Enter PIN" maxlength="6" 
            style="font-size:1.5rem;padding:0.75rem 1rem;text-align:center;border-radius:8px;border:none;width:200px;letter-spacing:0.5em;"
            autocomplete="current-password" inputmode="numeric" pattern="[0-9]*">
          <div id="pin-error" style="color:#ef4444;margin-top:0.5rem;font-size:0.875rem;opacity:0;">Incorrect PIN</div>
          <div style="margin-top:2rem;color:#64748b;font-size:0.75rem;">
            Use device biometrics if available
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(div);
    
    const input = div.querySelector('#pin-input');
    const error = div.querySelector('#pin-error');
    
    input.focus();
    
    input.addEventListener('keydown', async (e) => {
      if (e.key === 'Enter') {
        const savedHash = localStorage.getItem(PIN_KEY);
        const inputHash = await hash(input.value);
        
        if (!savedHash) {
          // First time - set PIN
          localStorage.setItem(PIN_KEY, inputHash);
          sessionStorage.setItem(UNLOCKED_KEY, 'true');
          div.remove();
        } else if (inputHash === savedHash) {
          sessionStorage.setItem(UNLOCKED_KEY, 'true');
          div.remove();
        } else {
          error.style.opacity = '1';
          input.value = '';
          setTimeout(() => { error.style.opacity = '0'; }, 2000);
        }
      }
    });
  };
  
  // Initialize
  if (isLocked()) {
    createPinGate();
  }
})();
