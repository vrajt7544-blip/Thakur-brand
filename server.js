const express = require('express');
const bodyParser = require('body-parser');
const login = require('fca-project-orion');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

// Main Doraemon Dashboard Layout
app.get('/', (req, res) => {
    res.send(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Vraj FB Auto Sender</title>
        <style>
            body {
                margin: 0; padding: 0;
                font-family: 'Arial', sans-serif;
                /* Doraemon Bright Cute Background */
                background: linear-gradient(rgba(255, 255, 255, 0.2), rgba(255, 255, 255, 0.2)), 
                            url('https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?q=80&w=1200') no-repeat center center fixed;
                background-size: cover;
                display: flex; justify-content: center; align-items: center;
                min-height: 100vh;
            }
            .main-box {
                background: rgba(255, 255, 255, 0.85);
                backdrop-filter: blur(5px);
                border-radius: 20px;
                padding: 25px;
                box-shadow: 0 10px 25px rgba(0,0,0,0.2);
                max-width: 450px; width: 100%;
                border: 4px solid #1e90ff; /* Doraemon Blue Border */
                text-align: center;
            }
            h1 { color: #1e90ff; margin-bottom: 5px; font-size: 2rem; text-shadow: 1px 1px 2px #fff; }
            .subtitle { color: #ff4500; font-weight: bold; margin-bottom: 20px; font-size: 0.9rem; }
            
            /* Form Input Boxes */
            .input-group {
                background: #f0f8ff;
                border: 2px solid #87cefa;
                border-radius: 10px;
                padding: 12px;
                margin-bottom: 15px;
                text-align: left;
            }
            .input-group label {
                display: block;
                font-weight: bold;
                color: #333;
                margin-bottom: 6px;
                font-size: 0.85rem;
            }
            .input-group input, .input-group textarea {
                width: 100%;
                padding: 8px;
                border: 1px solid #b0c4de;
                border-radius: 5px;
                box-sizing: border-box;
                font-size: 0.9rem;
            }
            .input-group textarea { resize: none; height: 70px; }
            
            button {
                background: #1e90ff;
                color: white; border: none;
                padding: 12px; width: 100%;
                font-size: 1.1rem; font-weight: bold;
                border-radius: 10px; cursor: pointer;
                box-shadow: 0 4px 6px rgba(0,0,0,0.1);
                transition: 0.2s;
            }
            button:hover { background: #00bfff; }
            .footer { margin-top: 15px; font-size: 0.8rem; color: #555; font-weight: bold; }
        </style>
    </head>
    <body>
        <div class="main-box">
            <h1>VRAJ SERVER</h1>
            <div class="subtitle">Personal Profile Auto Message Sender</div>
            
            <form action="/send-message" method="POST">
                <!-- BOX 1: Cookies input -->
                <div class="input-group">
                    <label>🎁 BOX 1: Facebook AppState Cookies (JSON)</label>
                    <textarea name="cookies" placeholder='[{"key": "c_user", "value": "..."}]' required></textarea>
                </div>

                <!-- BOX 2: Target UID -->
                <div class="input-group">
                    <label>🎯 BOX 2: Target User UID / Thread ID</label>
                    <input type="text" name="targetID" placeholder="e.g., 1000837482910" required>
                </div>

                <!-- BOX 3: Message Text -->
                <div class="input-group">
                    <label>💬 BOX 3: Your Message</label>
                    <textarea name="messageContent" placeholder="Write your message here..." required></textarea>
                </div>

                <button type="submit">🚀 Send From My Profile</button>
            </form>
            <div class="footer">Powered by Vraj Script Engine</div>
        </div>
    </body>
    </html>
    `);
});

// Handling the form submission and sending message using personal profile cookies
app.post('/send-message', (req, res) => {
    const { cookies, targetID, messageContent } = req.body;

    try {
        const appState = JSON.parse(cookies);

        login({ appState: appState }, (err, api) => {
            if (err) {
                return res.send(`<h2>❌ Login Failed! Apni cookies check karein. Error: ${err.message}</h2>`);
            }

            // Target user ko message bhejna bina kisi bot trigger ke
            api.
