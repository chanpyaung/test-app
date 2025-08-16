const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

async function deleteUserAndJobsByEmail(email) {
  // Find the user by email
  const user = await prisma.user.findUnique({
    where: { email }
  });

  if (!user) {
    console.log('User not found.');
    return;
  }

  // Delete related jobs first
  await prisma.job.deleteMany({
    where: { authorId: user.id }
  });

  // Then delete the user
  await prisma.user.delete({
    where: { email }
  });

  console.log('User and related jobs deleted.');
}

deleteUserAndJobsByEmail('john@example.com')
.then(() => {
    console.log("deleted user with john@exammple.com");
})
.catch(e => {
    console.error(e);
}).finally(() => {
    prisma.$disconnect();
});