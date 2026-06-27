fetch("https://wekaro1569.app.n8n.cloud/webhook/lead-form", {
  method: "POST",
  headers: {
    "Content-Type": "application/json"
  },
  body: JSON.stringify({
    name,
    email,
    phone
  })
});
