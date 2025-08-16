const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

prisma.user.create({
    data: {
        email: 'john@example.com',
        name: 'John Doe',
        password: 'securepassword123',
        jobs: {
            create: [{
                company: 'Tech Corp',
                position: 'Software Engineer',
                link: 'https://techcorp.com/jobs/123',
            }]
        }
    }
})
.then(() => {
  console.log("User and job created successfully.");
})
.catch(e => {
    console.error(e);
}).finally(() => {
    prisma.$disconnect();
});