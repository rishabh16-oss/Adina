const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

async function check() {
  const projects = await prisma.project.findMany({ include: { gallery: true } });
  console.log("PROJECTS (" + projects.length + "):");
  for (const p of projects) {
    console.log(p.slug, "-> cover:", p.coverImage, "gallery:", p.gallery.length);
  }
  const testimonials = await prisma.testimonial.findMany();
  console.log("TESTIMONIALS (" + testimonials.length + "):");
  for (const t of testimonials) {
    console.log(t.name, "-> photo:", t.photoUrl);
  }
  const media = await prisma.media.findMany();
  console.log("MEDIA (" + media.length + "):", media);
  const posts = await prisma.post.findMany();
  console.log("POSTS (" + posts.length + "):");
  for (const post of posts) {
    console.log(post.slug, "-> coverImage:", post.coverImage);
  }
  await prisma.$disconnect();
}

check().catch(console.error);
