
const SUPABASE_URL = "https://flcrzqevqhsskhtujnye.supabase.co";
const SUPABASE_KEY = "sb_publishable_BY8gfO2H-W1_gh7sWM1Ymw_ci-D4-bU";

const client = supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

// 🔐 CHECK LOGIN SESSION
async function checkAuth() {
  const { data } = await client.auth.getSession();

  if (!data.session) {
    alert("Please login first!");
    window.location.href = "admin.html";
  }
}

checkAuth();

// 🎯 Generate ID
function generateID() {
  return "CERT-" + Math.random().toString(36).substring(2, 8).toUpperCase();
}

// ➕ ADD CERTIFICATE
async function addCertificate() {

  const name = document.getElementById("name").value.trim();
  const roll = document.getElementById("roll").value.trim();
  const event = document.getElementById("event").value.trim();
  const date = document.getElementById("date").value;
  const position = document.getElementById("position").value.trim();

  const msg = document.getElementById("msg");

  if (!name || !roll || !event || !date || !position) {
    msg.innerText = "❌ Fill all fields";
    return;
  }

  msg.innerText = "Adding...";

  try {
    const { error } = await client.from("certificates").insert([{
      cert_id: generateID(),
      name,
      roll,
      event,
      date,
      position,
      status: "winner"
    }]);

    if (error) throw error;

    msg.innerText = "✅ Certificate Added!";
    loadCertificates();

  } catch (err) {
    console.error(err);
    msg.innerText = "⚠️ Error adding data";
  }
}

// 📄 LOAD DATA
async function loadCertificates() {

  const { data, error } = await client
    .from("certificates")
    .select("*")
    .order("id", { ascending: false });

  if (error) {
    console.log(error);
    return;
  }

  let html = "";

  data.forEach(c => {
    html += `
      <div style="margin:10px; background:#222; padding:10px;">
        <b>${c.name}</b> (${c.position})<br>
        ${c.event}<br>
        ID: ${c.cert_id}
        <br>
        <button onclick="deleteCert(${c.id})">Delete</button>
      </div>
    `;
  });

  document.getElementById("list").innerHTML = html;
}

// 🗑️ DELETE
async function deleteCert(id) {

  if (!confirm("Delete this certificate?")) return;

  const { error } = await client
    .from("certificates")
    .delete()
    .eq("id", id);

  if (!error) {
    loadCertificates();
  }
}

// 🚪 LOGOUT
async function logout() {
  await client.auth.signOut();
  window.location.href = "admin.html";
}

// LOAD DATA ON PAGE OPEN
loadCertificates();