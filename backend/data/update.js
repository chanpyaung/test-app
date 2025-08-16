const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

prisma.user.update({
    where: {
        email: 'john@example.com'},
    data: {
        name: 'John Smith',
        password: 'newsecurepassword123',
    }
})
.then(data => {
    console.log("Updated users:", data);
})
.catch(e => {
    console.error(e);
}).finally(() => {
    prisma.$disconnect();
});


// Upsert
// prisma.user.upsert({
//     where: {
//         email: 'john@example.com'},
//     update: {
//         name: 'John Smith',
//         password: 'newsecurepassword123',
//     },
//     create: {
//         email: 'alan@example.com',
//         name: 'Alan Smith',
//         password: 'securepassword123',
//     }
// })
// .then(data => {
//     console.log("Updated users:", data);
// })
// .catch(e => {
//     console.error(e);
// }).finally(() => {
//     prisma.$disconnect();
// });
