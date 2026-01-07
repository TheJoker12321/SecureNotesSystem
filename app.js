import express from 'express'
import 'dotenv/config'
import { auth } from './routes/authServer.js'


const app = express()
app.use(express.json())
app.use('/auth', auth)



app.listen(process.env.PORT)