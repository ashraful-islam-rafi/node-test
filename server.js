import express from "express";
const app = express();

app.get("/", (req, res) => {
    res.send("Hello world, everything is working fine it seems?")
});

const PORT = 3000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));