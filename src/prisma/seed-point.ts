import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
    // clear old data
    await prisma.order.deleteMany();
    await prisma.product.deleteMany();
    await prisma.user.deleteMany();

    // create Users
    const user = await prisma.user.createMany({
        data:[
            {name: "Nadi", email:"nadi@gmail.com", points:100},
            {name: "David", email:"david@gmail.com", points:200},
            {name: "Fanny", email:"fanny@gmail.com", points:250},
        ]
    });
}

main()
    .then(()=>{
        console.log("seeding completed");
    })
    .catch((e)=>{
        console.error(e);
    })
    .finally(async()=>{
        await prisma.$disconnect()
    })