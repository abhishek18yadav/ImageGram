import express from 'express';
import connectDB from './config/dbconfig.js';
import apiRouter from './routers/apiRouter.js';
const app = express();
const PORT = 3000;
app.use(express.json());
app.use(express.text());
app.use(express.urlencoded());

app.use('/api', apiRouter);
app.get('/ping', (req, res) => {
    console.log(req.query);
    console.log(req.body);
    return res.json({ message: 'pong' })
});
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
    connectDB();
})