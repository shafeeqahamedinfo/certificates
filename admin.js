// 🔑 PUT YOUR KEYS HERE
const SUPABASE_URL = "https://flcrzqevqhsskhtujnye.supabase.co";
const SUPABASE_KEY = "sb_publishable_BY8gfO2H-W1_gh7sWM1Ymw_ci-D4-bU";

const client = supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

// LOGIN FUNCTION
async function login() {

  const emailInput = document.getElementById("email").value.trim();
  const passwordInput = document.getElementById("password").value.trim();

  const msg = document.getElementById("msg");

  msg.innerText = "Logging in...";

  try {
    const { data, error } = await client.auth.signInWithPassword({
      email: emailInput,
      password: passwordInput
    });

    if (error) {
      msg.innerText = "❌ " + error.message;
      return;
    }

    msg.innerText = "✅ Login Success";

    // Redirect after login
    setTimeout(() => {
      window.location.href = "dashboard.html";
    }, 1000);

  } catch (err) {
    console.error(err);
    msg.innerText = "⚠️ Something went wrong";
  }
}