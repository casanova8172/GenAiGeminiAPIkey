import { GoogleGenAI } from "@google/genai";
import readlineSync from "readline-sync";

const ai = new GoogleGenAI({ apiKey: "AIzaSyC3NSKZ0b83ETCXfq2npfXZYeLocWQWk2c" });
const History = [];

// this is a simple chatting function using history to store the conversation
async function Chatting(userProblem) {

    History.push({ role: "user", text: userProblem });
    const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: History,
    });
    History.push({ role: "model", text: response.text });
    console.log(response.text);
}


async function main() {
    const userProblem = readlineSync.question('Please enter your problem: ');
    await Chatting(userProblem);
    main();
}
await main();