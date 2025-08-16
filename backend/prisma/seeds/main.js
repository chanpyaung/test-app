const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

const { UserSeeder} = require('./UserSeeder');
const { JobSeeder } = require('./JobSeeder');
const { tr } = require('@faker-js/faker');

async function main() {
    try {
        await UserSeeder();
        await JobSeeder();
    } catch (error) {
        console.error("Error seeding data:", error);
    } finally {
        await prisma.$disconnect(); 
    }
}

main();