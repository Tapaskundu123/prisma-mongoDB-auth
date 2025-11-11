import express, { urlencoded } from 'express';
import cookieParser from 'cookie-parser';
import { router } from './routes/UserRoute.js';
const app = express();

//regular middleware
app.use(express.json());
app.use(express.urlencoded({extended:true}));

//cookie middleware
app.use(cookieParser());

app.use('/api',router)

app.get('/', (req, res) => {
  res.send('server is running on PORT: 3000');
});

const PORT = 3000;

app.listen(PORT, () => {
  console.log('server is running on:http://localhost:',PORT);
});
