const { PrismaClient } = require('@prisma/client');
const { faker } = require('@faker-js/faker');
const bcrypt = require('bcrypt');

const prisma = new PrismaClient();

async function UserSeeder() {
    const password = await bcrypt.hash('securepassword123', 10);

    console.log("Seeding users...");

    for (let i = 0; i < 10; i++) {
        const username = faker.person.fullName();
        const email = faker.internet.email();

        await prisma.user.upsert({
            where: { email },
            update: {},
            create: {
                name: username,
                email: email,
                password: password,
            }
        });
    }

    console.log("Users seeded successfully.");
}

module.exports = { UserSeeder };