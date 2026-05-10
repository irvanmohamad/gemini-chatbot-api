import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

const ai = new GoogleGenAI(process.env.GEMINI_API_KEY);
const GEMINI_MODEL = "gemini-2.5-flash";

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.post('/api/chat', async (req, res) => {
    const { conversation } = req.body;
    try {
        if (!Array.isArray(conversation)) {
            return res.status(400).json({ error: 'Conversation must be an array' });
        }

        const contents = conversation.map(({ role, text }) => ({
            role,
            parts: [{ text }]
        }));

        const result = await ai.models.generateContent({
            model: GEMINI_MODEL,
            systemInstruction: "Jawab hanya menggunakan bahasa Indonesia.",
            contents,
            generationConfig: {
                temperature: 0.9,
                topP: 1,
                topK: 1,
            }
        });

        if (!result || !result.text) {
            return res.status(500).json({ error: 'No response from Gemini API' });
        }
        res.status(200).json({ result: result.text });
    } catch (e) {
        console.error(e);
        res.status(500).json({ error: e.message });
    }
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server ready on http://localhost:${PORT}`);
});
