export default async function handler(req, res) {
  try {
    const { query } = req.body; // Visitor's search input

    if (!query || query.trim() === "") {
      return res.status(400).json({ error: "Query is required" });
    }

    // Call Groq API securely
    const response = await fetch("https://api.groq.com/api/openai/v1/responses", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${process.env.GROQ_API_KEY}`, // Secret key
      },
      body: JSON.stringify({
        model: "groq/compound",
        input: query,
      }),
    });

    const data = await response.json();
    res.status(200).json(data);

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Something went wrong" });
  }
}
