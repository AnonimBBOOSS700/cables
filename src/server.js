import express from "express";
import 'dotenv/config';

const app = express()
const port = process.env.PORT ?? 3000;


app.get('/api/health', (req, res) => {
    console.log('Health endpoint reached')
    res.json({
        "status": "ok"
    })
})

app.listen(port, ()=>{
    console.log(`Server running at http://localhost:${port}`)
})