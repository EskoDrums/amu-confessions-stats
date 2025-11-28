const SUPABASE_URL = "https://guiuexqotbmktthvksio.supabase.co";
const SUPABASE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imd1aXVleHFvdGJta3R0aHZrc2lvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjMyMDk4MzEsImV4cCI6MjA3ODc4NTgzMX0.wjEBNXuBhpA94iBSxoTLGZqRHquaNBz4iw_MACl2oDs";

async function fetchStats() {
    const headers = {
        apiKey: SUPABASE_KEY,
        Authorization: `Bearer ${SUPABASE_KEY}`,
    };

    // ✅ USERS (use user_id)
    const users = await fetch(`${SUPABASE_URL}/rest/v1/users?select=user_id`, { headers });
    const usersData = await users.json();
    document.getElementById("totalUsers").innerText = usersData.length;

    // ✅ CONFESSIONS (use confession_id)
    const conf = await fetch(`${SUPABASE_URL}/rest/v1/confessions?select=id`, { headers });
    const confData = await conf.json();
    document.getElementById("totalConfessions").innerText = confData.length;

    // ✅ COMMENTS (use comment_id)
    const comments = await fetch(`${SUPABASE_URL}/rest/v1/comments?select=id`, { headers });
    const commentsData = await comments.json();
    document.getElementById("totalComments").innerText = commentsData.length;

    
    drawCharts(confData, commentsData);
}


// CHARTS
function drawCharts(confData, commentsData) {
    new Chart(document.getElementById("confessionChart"), {
        type: "line",
        data: {
            labels: confData.map((_, i) => i + 1),
            datasets: [{
                label: "Confessions",
                data: confData.map((_, i) => i + 1),
            }]
        }
    });

    new Chart(document.getElementById("commentChart"), {
        type: "bar",
        data: {
            labels: commentsData.map((_, i) => i + 1),
            datasets: [{
                label: "Comments",
                data: commentsData.map((_, i) => i + 1),
            }]
        }
    });
}

fetchStats();
