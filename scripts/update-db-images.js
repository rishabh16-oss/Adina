const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

async function updateDb() {
  console.log("Updating database project images...");
  
  // 1. 50kw commercial rooftop
  await prisma.project.updateMany({
    where: { slug: "50kw-commercial-rooftop-sahibabad-ghaziabad" },
    data: { coverImage: "/images/commercial-rooftop-plant.jpg" }
  });

  // 2. 10kw luxury pergola
  await prisma.project.updateMany({
    where: { slug: "10kw-luxury-pergola-raj-nagar-extension" },
    data: { coverImage: "/images/hero-solar-pergola.jpg" }
  });

  // Check any other project with broken 404 unsplash images
  const allProjects = await prisma.project.findMany();
  for (const p of allProjects) {
    if (p.coverImage.includes("photo-1509391365360-2e959784a276")) {
      await prisma.project.update({
        where: { id: p.id },
        data: { coverImage: "/images/commercial-rooftop-plant.jpg" }
      });
    } else if (p.coverImage.includes("photo-1508873696983-2df5293cb32b")) {
      await prisma.project.update({
        where: { id: p.id },
        data: { coverImage: "/images/hero-solar-pergola.jpg" }
      });
    }
  }

  const updatedProjects = await prisma.project.findMany();
  console.log("Updated projects in DB:");
  for (const p of updatedProjects) {
    console.log("- " + p.slug + ": " + p.coverImage);
  }

  await prisma.$disconnect();
}

updateDb().catch(console.error);
