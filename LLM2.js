import { GoogleGenAI } from "@google/genai";
import readlineSync from "readline-sync";

const ai = new GoogleGenAI({ apiKey: "AIzaSyC3NSKZ0b83ETCXfq2npfXZYeLocWQWk2c" });

const chat = ai.chats.create({
    model: "gemini-2.5-flash",
    History: []
});



async function main() {
    const userProblem = readlineSync.question('Please enter your problem: ');
    const response = await chat.sendMessage({
        message: userProblem,
    });
    console.log("........................LLM Answer:>.......................................")
    console.log(response.text);
    main();
}
await main();