import express from "express"
import { routerPoint } from './routes/transfer-point'
import { router } from './routes/product-route'

const app = express()
const PORT = 3000

app.use(express.json())

app.use("/api/v1", routerPoint)

app.use((err:any, req:any, res:any, next:any) => {
    console.log(err)
    res.status(err.status || 500).json({error: err.message || "Internal server error"})
})

app.listen(PORT, () => {
    console.log('server is running')
})