    import express from "express";
    import fetch from "node-fetch";
    import cors from "cors"; 
    const app = express();
    const PORT = 5000;

    const TELEGRAM_BOT_TOKEN = "8464914382:AAEYsRJMDUD3grkXi9_n2k9Dbgepq8U4On8";
    const CHAT_ID = "7281878643";

    app.use(cors({
        origin: "http://localhost:5173", 
        methods: ["GET", "POST"],
        credentials: true
    }));

    app.use(express.json());

    app.post("/send-message", async (req, res) => {
        const { name, email, message } = req.body;

        const text = `
    📩 Новое сообщение с сайта:
    👤 Имя: ${name}
    📧 Почта: ${email}
    💬 Сообщение: ${message}
    `;

        try {
            const response = await fetch(
                `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`,
                {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                        chat_id: CHAT_ID,
                        text,
                    }),
                }
            );

            const data = await response.json();
            console.log("Ответ Telegram:", data);

            res.json({ success: true, data });
        } catch (error) {
            console.error("Ошибка при отправке:", error);
            res.status(500).json({ success: false, error: error.message });
        }
    });

    app.listen(PORT, () => console.log(`🚀 Сервер запущен на http://localhost:${PORT}`));
