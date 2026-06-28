const express = require("express");
const app = express();

const RAM_SIZES = [1024, 512, 4096, 2048, 1536];

app.get("/api/get-ram", (req, res) => {
    // pick a random RAM size
    const randomIndex = Math.floor(Math.random() * RAM_SIZES.length);
    const selectedRam = RAM_SIZES[randomIndex];

    res.json({
        status: "ok",
        message: "Generated ram size no match to get-ram.js",
        ram: selectedRam,
        pool: RAM_SIZES
    });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`API running on port ${PORT}`);
});
