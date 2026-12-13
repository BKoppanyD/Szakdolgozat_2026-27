const express = require("express");
const router = express.Router();
const pool = require("../db");

//kategoriak
router.get('/categories',async(req,res)=>{
    try {
        const [rows] = await pool.query("SELECT id FROM categories ORDER BY name ASC");
        res.status(200).json(rows);
    }catch (error) {
        console.error('Hiba a kategóriak lekérdezesekor:', error.message);
        res.status(500).json({ message: "Szerver hiba a kategóriak betöltése közben. "});
    }
});

//helyszinek

router.get('/locations',async(req,res)=>{
    try {
        const [rows] = await pool.query("SELECT DISTINCT location FROM trainers ORDER BY location ASC");
        res.status(200).json(rows.map((row)=>row.location));
    }catch (error) {
        console.error('Hiba a helyszinek lekérdezesekor:', error.message);
        res.status(500).json({ message: "Szerver hiba a helyszinek betöltése közben. "});
    }
})

module.exports = router;