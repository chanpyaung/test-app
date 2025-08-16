const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

// prisma.user.findMany()
// .then(data => {
//     console.log("Fetched users:", data);
// })
// .catch(e => {
//     console.error(e);
// }).finally(() => {
//     prisma.$disconnect();
// });

prisma.user.findFirst({
    where: {
        email: 'john@example.com'
    },
    include: {
        jobs: true
    },
})
.then(user => {
    if (user) {
        console.log("User found:", user);
    } else {
        console.log("No user found with that email.");
    }
})
.catch(e => {
    console.error(e);
}).finally(() => {
    prisma.$disconnect();
});