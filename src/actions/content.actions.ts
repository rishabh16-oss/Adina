"use server";

import { revalidatePath } from "next/cache";
import { requireRole } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { updateSiteSetting } from "@/services/content.service";

// --- Settings ---
export async function saveSiteSettingsAction(settings: Record<string, string>) {
  try {
    await requireRole(["SUPER_ADMIN"]);
    for (const [key, val] of Object.entries(settings)) {
      await updateSiteSetting(key, val);
    }
    revalidatePath("/");
    revalidatePath("/contact");
    revalidatePath("/admin/settings");
    return { success: true };
  } catch (err: any) {
    return { success: false, error: err.message };
  }
}

// --- Services CRUD ---
export async function createServiceAction(data: {
  title: string;
  slug: string;
  summary: string;
  content: string;
  iconOrImage?: string;
  order?: number;
}) {
  try {
    await requireRole(["SUPER_ADMIN", "EDITOR"]);
    const cleanSlug = (data.slug || data.title.toLowerCase().replace(/[^a-z0-9]+/g, "-"))
      .replace(/^-+|-+$/g, "");

    const service = await prisma.service.create({
      data: {
        title: data.title,
        slug: cleanSlug,
        summary: data.summary,
        content: data.content,
        iconOrImage: data.iconOrImage || "Sun",
        order: data.order || 0,
        isPublished: true,
      },
    });

    revalidatePath("/services");
    revalidatePath("/");
    revalidatePath("/admin/services");
    return { success: true, service };
  } catch (err: any) {
    return { success: false, error: err.message };
  }
}

export async function deleteServiceAction(id: string) {
  try {
    await requireRole(["SUPER_ADMIN", "EDITOR"]);
    await prisma.service.delete({ where: { id } });
    revalidatePath("/services");
    revalidatePath("/");
    revalidatePath("/admin/services");
    return { success: true };
  } catch (err: any) {
    return { success: false, error: err.message };
  }
}

// --- Projects CRUD ---
export async function createProjectAction(data: {
  title: string;
  slug: string;
  location: string;
  type: string;
  capacityKw: number;
  summary: string;
  content: string;
  coverImage: string;
  isFeatured?: boolean;
}) {
  try {
    await requireRole(["SUPER_ADMIN", "EDITOR"]);
    const cleanSlug = (data.slug || data.title.toLowerCase().replace(/[^a-z0-9]+/g, "-"))
      .replace(/^-+|-+$/g, "");

    const project = await prisma.project.create({
      data: {
        title: data.title,
        slug: cleanSlug,
        location: data.location,
        type: data.type || "RESIDENTIAL",
        capacityKw: data.capacityKw,
        summary: data.summary,
        content: data.content,
        coverImage: data.coverImage,
        isFeatured: data.isFeatured ?? true,
        isPublished: true,
      },
    });

    revalidatePath("/projects");
    revalidatePath("/");
    revalidatePath("/admin/projects");
    return { success: true, project };
  } catch (err: any) {
    return { success: false, error: err.message };
  }
}

export async function deleteProjectAction(id: string) {
  try {
    await requireRole(["SUPER_ADMIN", "EDITOR"]);
    await prisma.project.delete({ where: { id } });
    revalidatePath("/projects");
    revalidatePath("/");
    revalidatePath("/admin/projects");
    return { success: true };
  } catch (err: any) {
    return { success: false, error: err.message };
  }
}

// --- Blog Posts CRUD ---
export async function createPostAction(data: {
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  category: string;
  tags?: string[];
  coverImage?: string;
  status?: string;
}) {
  try {
    const session = await requireRole(["SUPER_ADMIN", "EDITOR"]);
    const cleanSlug = (data.slug || data.title.toLowerCase().replace(/[^a-z0-9]+/g, "-"))
      .replace(/^-+|-+$/g, "");

    const post = await prisma.post.create({
      data: {
        title: data.title,
        slug: cleanSlug,
        excerpt: data.excerpt,
        content: data.content,
        category: data.category || "Solar News",
        tags: JSON.stringify(data.tags || ["Solar", "Ghaziabad", "Clean Energy"]),
        status: data.status || "PUBLISHED",
        coverImage: data.coverImage || null,
        authorId: session.id,
        publishedAt: new Date(),
      },
    });

    revalidatePath("/blog");
    revalidatePath("/");
    revalidatePath("/admin/blog");
    return { success: true, post };
  } catch (err: any) {
    return { success: false, error: err.message };
  }
}

export async function deletePostAction(id: string) {
  try {
    await requireRole(["SUPER_ADMIN", "EDITOR"]);
    await prisma.post.delete({ where: { id } });
    revalidatePath("/blog");
    revalidatePath("/");
    revalidatePath("/admin/blog");
    return { success: true };
  } catch (err: any) {
    return { success: false, error: err.message };
  }
}

// --- FAQs CRUD ---
export async function createFaqAction(question: string, answer: string, order = 0) {
  try {
    await requireRole(["SUPER_ADMIN", "EDITOR"]);
    await prisma.faq.create({
      data: { question, answer, order },
    });
    revalidatePath("/faq");
    revalidatePath("/admin/faqs");
    return { success: true };
  } catch (err: any) {
    return { success: false, error: err.message };
  }
}

export async function deleteFaqAction(id: string) {
  try {
    await requireRole(["SUPER_ADMIN", "EDITOR"]);
    await prisma.faq.delete({ where: { id } });
    revalidatePath("/faq");
    revalidatePath("/admin/faqs");
    return { success: true };
  } catch (err: any) {
    return { success: false, error: err.message };
  }
}

// --- Testimonials CRUD ---
export async function createTestimonialAction(data: {
  name: string;
  location: string;
  rating: number;
  quote: string;
  photoUrl?: string;
}) {
  try {
    await requireRole(["SUPER_ADMIN", "EDITOR"]);
    await prisma.testimonial.create({
      data: {
        name: data.name,
        location: data.location,
        rating: data.rating,
        quote: data.quote,
        photoUrl: data.photoUrl || null,
      },
    });
    revalidatePath("/testimonials");
    revalidatePath("/admin/testimonials");
    return { success: true };
  } catch (err: any) {
    return { success: false, error: err.message };
  }
}

export async function deleteTestimonialAction(id: string) {
  try {
    await requireRole(["SUPER_ADMIN", "EDITOR"]);
    await prisma.testimonial.delete({ where: { id } });
    revalidatePath("/testimonials");
    revalidatePath("/admin/testimonials");
    return { success: true };
  } catch (err: any) {
    return { success: false, error: err.message };
  }
}
