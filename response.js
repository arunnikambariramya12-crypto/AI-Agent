async function sendToN8N(data) {
  const response = await fetch("https://n8n.yourdomain.com/webhook/test", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(data)
  });

  const result = await response.json();
  console.log("Webhook Output:", result);
}
fetch("https://arunnika12.app.n8n.cloud/webhook-test/...", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ topic })
})
.then(res => res.json())
.then(data => {
    localStorage.setItem("summary", data.summary);
    localStorage.setItem("topic", topic);
    window.location.href = "result.html";
})
.catch(err => console.error("Error:", err));
