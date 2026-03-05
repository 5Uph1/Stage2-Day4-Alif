import express from "express"
import { addStock } from "../controllers/stock-controller"

export const router = express.Router()

router.post('/suppliers/stock', addStock)