import { prisma } from "@/lib/db";

// Services
export async function getServices(publishedOnly = true) {
  return await prisma.service.findMany({
    where: publishedOnly ? { isPublished: true } : undefined,
    orderBy: { order: "asc" },
  });
}

export async function getServiceBySlug(slug: string) {
  return await prisma.service.findUnique({
    where: { slug },
    include: {
      faqs: {
        orderBy: { order: "asc" },
      },
    },
  });
}

// Projects
export async function getProjects(params?: {
  featuredOnly?: boolean;
  type?: string;
  limit?: number;
}) {
  const where: any = { isPublished: true };
  if (params?.featuredOnly) where.isFeatured = true;
  if (params?.type && params.type !== "ALL") where.type = params.type;

  return await prisma.project.findMany({
    where,
    orderBy: { capacityKw: "desc" },
    take: params?.limit,
    include: {
      gallery: {
        orderBy: { order: "asc" },
      },
    },
  });
}

export async function getProjectBySlug(slug: string) {
  return await prisma.project.findUnique({
    where: { slug },
    include: {
      gallery: {
        orderBy: { order: "asc" },
      },
    },
  });
}

// Testimonials
export async function getTestimonials() {
  return await prisma.testimonial.findMany({
    where: { isPublished: true },
    orderBy: { order: "asc" },
  });
}

// FAQs
export async function getFaqs() {
  return await prisma.faq.findMany({
    orderBy: { order: "asc" },
  });
}

// Posts (Blog)
export async function getPosts(params?: {
  publishedOnly?: boolean;
  category?: string;
  limit?: number;
}) {
  const where: any = {};
  if (params?.publishedOnly ?? true) where.status = "PUBLISHED";
  if (params?.category && params.category !== "ALL") where.category = params.category;

  return await prisma.post.findMany({
    where,
    orderBy: { publishedAt: "desc" },
    take: params?.limit,
    include: {
      author: {
        select: { name: true, email: true },
      },
    },
  });
}

export async function getPostBySlug(slug: string) {
  return await prisma.post.findUnique({
    where: { slug },
    include: {
      author: {
        select: { name: true, email: true },
      },
    },
  });
}

// Site Settings
export async function getSiteSettings(): Promise<Record<string, string>> {
  const rows = await prisma.siteSetting.findMany();
  const settings: Record<string, string> = {};
  for (const row of rows) {
    try {
      settings[row.key] = JSON.parse(row.value);
    } catch {
      settings[row.key] = row.value;
    }
  }
  return settings;
}

export async function updateSiteSetting(key: string, value: string) {
  return await prisma.siteSetting.upsert({
    where: { key },
    update: { value: JSON.stringify(value) },
    create: { key, value: JSON.stringify(value) },
  });
}
