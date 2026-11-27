 const express = require("express");
const path = require("path");
require("dotenv").config();

const app = express();

app.use(express.json());
app.use(express.static(__dirname));

app.post("/chat", async (req, res) => {
try {
const { message } = req.body;

if (!message) {
return res.status(400).json({ error: "Please enter a message." });
}

const OpenAI = require("openai");
const client = new OpenAI({
apiKey: process.env.OPENAI_API_KEY,
});

const response = await client.responses.create({
model: "gpt-4.1-mini",
input: message,
});

res.json({ reply: response.output_text });
} catch (error) {
console.error(error);
res.status(500).json({ error: "AI connection failed." });
}
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
console.log(`Nexora is running on port ${PORT}`);
});