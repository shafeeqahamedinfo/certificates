
// 🔑 PUT YOUR SUPABASE KEYS
const SUPABASE_URL = "https://flcrzqevqhsskhtujnye.supabase.co";
const SUPABASE_KEY = "sb_publishable_BY8gfO2H-W1_gh7sWM1Ymw_ci-D4-bU";

const client = supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

async function search() {

  const name = document.getElementById("nameInput").value.trim();
  const roll = document.getElementById("rollInput").value.trim();
  const event = document.getElementById("eventInput").value.trim();

  const loader = document.getElementById("loader");
  const msg = document.getElementById("msg");

  loader.classList.remove("hidden");
  msg.innerText = "";

  try {
    const { data, error } = await client
      .from("certificates")
      .select("*")
      .eq("status","winner")
      .ilike("name", `%${name}%`)
      .ilike("roll", `%${roll}%`)
      .ilike("event", `%${event}%`);

    loader.classList.add("hidden");

    if (error) throw error;

    if (data.length > 0) {

      const c = data[0];

      document.getElementById("cName").innerText = c.name;
      document.getElementById("cPosition").innerText = "🏆 " + c.position + " Place";
      document.getElementById("cEvent").innerText = c.event;
      document.getElementById("cDate").innerText = c.date;
      document.getElementById("cID").innerText = c.cert_id;

      document.getElementById("certificate").classList.remove("hidden");

    } else {
      msg.innerText = "❌ Certificate Not Found";
    }

  } catch (err) {
    console.error(err);
    loader.classList.add("hidden");
    msg.innerText = "⚠️ Error fetching data";
  }
}

function downloadPDF() {

  const cert = document.querySelector(".cert-container");

  html2canvas(cert, {
    scale: 2,   // HIGH QUALITY
    useCORS: true
  }).then(canvas => {

    const imgData = canvas.toDataURL("image/png");

    const { jsPDF } = window.jspdf;

    const pdf = new jsPDF("landscape", "mm", "a4");

    const pageWidth = 297;   // A4 landscape
    const pageHeight = 210;

    pdf.addImage(imgData, "PNG", 0, 0, pageWidth, pageHeight);

    pdf.save("compsem26.pdf");

  });
}