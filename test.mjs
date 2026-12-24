const res = await fetch("https://generativelanguage.googleapis.com/v1beta/interactions", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    "x-goog-api-key": process.env.GEMINI_API_KEY,
  },
  body: JSON.stringify({ model: "gemini-3.5-flash-lite", input: "Say hello" }),
  signal: AbortSignal.timeout(30000), // give up after 30 seconds
});

console.log("Status:", res.status);
console.log(await res.text());