const express = require('express');
const cors = require('cors');
require('dotenv').config();
const pool = require('./db');

const trainersRouter=require('./routes/trainers');
const filtersRouter=require('./routes/filters');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.status(200).json({ message: 'Edzőkereső fut.' });
})

app.get("/api/health", async (req, res) => {
    try{
        const [rows] = await pool.query( 'SELECT COUNT (*) AS trainerCount  FROM trainers');
        res.status(200).json({
            status: 'ok',
            database:process.env.DB_NAME,
            trainerCount: rows[0].trainerCount
        })
    }catch(error){
        console.error('Adatbazis kapcsolati hiba:' ,error.message)
        res.status(500).json({
            status: 'error',
            message: 'Nem sikerult kapcsolodni a database-hez'
        })

    }

})


app.use('/api/trainers', trainersRouter);
app.use('/api', filtersRouter);

app.listen(PORT, () => {
    console.log("A szerver fut a " + PORT + " porton");
});