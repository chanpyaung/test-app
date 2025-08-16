const { PrismaClient } = require('@prisma/client');
const { faker } = require('@faker-js/faker');

const prisma = new PrismaClient();

async function JobSeeder() {
    console.log("Seeding jobs...");

    const jobs = [];

    for (let i = 0; i < 20; i++) {
        const position = "Software Engineer " + (i + 1);
        const company = faker.company.name();
        const link = faker.internet.url();
        const notes = faker.lorem.paragraph();
        const authorId = Math.floor(Math.random() * 10) + 1; // Assuming user IDs are from 1 to 10

        jobs.push({
            company,
            position,
            link,
            notes,
            authorId,
        });
    }

    await prisma.job.createMany({
        data: jobs,
    })
    console.log("Jobs seeded successfully.");
}

module.exports = { JobSeeder };