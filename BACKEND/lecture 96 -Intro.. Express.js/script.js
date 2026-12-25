
import { createClient } from
  "https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm";

// Supabase connection
const supabase = createClient(
  "YOUR_SUPABASE_URL",
  "YOUR_SUPABASE_PUBLISHABLE_KEY"
);

// DOM elements
const form = document.querySelector("#authForm");
const message = document.querySelector("#message");
const toggleBtn = document.querySelector("#toggleBtn");
const submitBtn = document.querySelector("#submitBtn");
const signupFields = document.querySelector("#signupFields");

let isLogin = false;

// Signup and Login mode
toggleBtn.addEventListener("click", () => {
  isLogin = !isLogin;

  signupFields.hidden = isLogin;

  document.querySelector("#name").required = !isLogin;
  document.querySelector("#phone").required = !isLogin;
  document.querySelector("#instagram").required = !isLogin;

  submitBtn.textContent = isLogin ? "Login" : "Create Account";

  toggleBtn.textContent = isLogin
    ? "New user? Create Account"
    : "Already have an account? Login";

  message.textContent = "";
});

// Form submit
form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const email = document.querySelector("#email").value.trim();
  const password = document.querySelector("#password").value;

  submitBtn.disabled = true;
  message.textContent = "Please wait...";

  try {
    let result;

    if (isLogin) {
      // Login
      result = await supabase.auth.signInWithPassword({
        email,
        password
      });

    } else {
      // Signup
      const name = document.querySelector("#name").value.trim();
      const phone = document.querySelector("#phone").value.trim();
      const instagram = document.querySelector("#instagram").value.trim();

      result = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            full_name: name,
            phone: phone,
            instagram: instagram
          }
        }
      });
    }

    if (result.error) {
      message.textContent = result.error.message;
    } else if (!isLogin && !result.data.session) {
      message.textContent =
        "Account created! Please verify your email.";
    } else {
      message.textContent = "Success!";

      document.querySelector("#authForm").hidden = true;
      toggleBtn.hidden = true;
      document.querySelector("#dashboard").hidden = false;

      document.querySelector("#userEmail").textContent =
        "Email: " + result.data.user.email;
    }

  } catch (error) {
    message.textContent = error.message;

  } finally {
    submitBtn.disabled = false;
  }
});

// Logout
document.querySelector("#logoutBtn").addEventListener("click", async () => {
  const { error } = await supabase.auth.signOut();

  if (error) {
    message.textContent = error.message;
    return;
  }

  document.querySelector("#dashboard").hidden = true;
  document.querySelector("#authForm").hidden = false;
  toggleBtn.hidden = false;

  form.reset();
  message.textContent = "Logged out successfully!";
});
