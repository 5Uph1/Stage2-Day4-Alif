import express from "express"
import { transferPoint, userPoints } from "../controllers/transfer-point"

export const routerPoint = express.Router()

routerPoint.post('/transfer-point', transferPoint)
routerPoint.get('/user-point/:id', userPoints)