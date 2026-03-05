import { Response, Request } from "express";
import { prisma } from "../prisma/client";

export const transferPoint = async (req:Request, res:Response, next:any) => {
    const { amount, senderId, receiverId} = req.body
    try {
        if(amount <= 0){
            throw{status: 500, message: "Jumlah point harus lebih dari nol"}
        }

        const [ sender, receiver ] = await Promise.all([
            prisma.user.findUnique({where:{id: senderId}}),
            prisma.user.findUnique({where:{id: receiverId}})
        ])

        if(!sender) return res.status(404).json({message: "Pengirim tidak ditemukan"}) 
        if(!receiver) return res.status(404).json({message: "Penerima tidak ditemukan"})

        if(sender.points < amount){
            return res.status(400).json({message: "Point tidak mencukupi"})
        }

        await prisma.$transaction(async (tx) => {
            await tx.user.update({
                where: {id:senderId},
                data: {points: {decrement: amount}}
            })

            await tx.user.update({
                where: {id: receiverId},
                data: {points: {increment: amount}}
            })
        })

        res.status(201).json("Transfer poin berhasil")
    } catch (error) {
        res.status(500).json("Internal server error")
    }
}

export const userPoints = async (req:Request, res:Response, next: any) => {
    try {
        const userId = Number(req.params.id)
        const userPoints = await prisma.user.findUnique({
            where: { id: userId },
            select: {
                id: true,
                points: true,
            },
        });
    
        res.status(200).json({message:"data ditemukan", data:userPoints})
    } catch (error) {
        res.status(500).json("Internal server error")
    }
}