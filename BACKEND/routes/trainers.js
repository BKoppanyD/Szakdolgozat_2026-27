const express = require("express");
const router = express.Router();
const pool = require("../db");



router.get("/", async (req, res) => {
    try {
        const [rows] = await pool.query("SELECT id, name, headline,location,gym_name,exprerience_years,hourly_rate,training_mode,rating,description,image_url FROM trainers ORDER BY name ASC");
        res.status(200).json(rows.map((t)=>({...t, rating:Number(t.rating)})));
    } catch (error) {
        console.error('Hiba az edzők lekérdezésekor:', error.message);
        res.status(500).json({ message: "Szerver hiba az edzők betöltése közben" });
    }
});

module.exports = router;