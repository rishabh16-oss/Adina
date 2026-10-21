import { prisma } from "@/lib/db";
import { LeadStatus } from "@/types";

export interface CreateLeadInput {
  name: string;
  phone: string;
  email?: string | null;
  city?: string | null;
  customerType?: string | null;
  monthlyBill?: number | null;
  roofArea?: number | null;
  message?: string | null;
  source?: string | null;
  utmSource?: string | null;
  utmMedium?: string | null;
  utmCampaign?: string | null;
}

export async function createLead(data: CreateLeadInput) {
  return await prisma.lead.create({
    data: {
      name: data.name,
      phone: data.phone,
      email: data.email || null,
      city: data.city || null,
      customerType: data.customerType || null,
      monthlyBill: data.monthlyBill || null,
      roofArea: data.roofArea || null,
      message: data.message || null,
      source: data.source || "website",
      utmSource: data.utmSource || null,
      utmMedium: data.utmMedium || null,
      utmCampaign: data.utmCampaign || null,
      status: "NEW",
    },
  });
}

export async function getLeads(params?: {
  status?: string;
  search?: string;
  limit?: number;
  offset?: number;
}) {
  const where: any = {};
  if (params?.status && params.status !== "ALL") {
    where.status = params.status;
  }
  if (params?.search) {
    where.OR = [
      { name: { contains: params.search } },
      { phone: { contains: params.search } },
      { city: { contains: params.search } },
    ];
  }

  const [leads, total] = await Promise.all([
    prisma.lead.findMany({
      where,
      orderBy: { createdAt: "desc" },
      take: params?.limit || 50,
      skip: params?.offset || 0,
      include: {
        notes: {
          orderBy: { createdAt: "desc" },
        },
      },
    }),
    prisma.lead.count({ where }),
  ]);

  return { leads, total };
}

export async function getLeadById(id: string) {
  return await prisma.lead.findUnique({
    where: { id },
    include: {
      notes: {
        orderBy: { createdAt: "desc" },
      },
    },
  });
}

export async function updateLeadStatus(id: string, status: LeadStatus) {
  return await prisma.lead.update({
    where: { id },
    data: { status },
  });
}

export async function addLeadNote(leadId: string, authorId: string, body: string) {
  return await prisma.leadNote.create({
    data: {
      leadId,
      authorId,
      body,
    },
  });
}

export async function getLeadStats() {
  const [total, newLeads, contacted, siteVisit, won, lost] = await Promise.all([
    prisma.lead.count(),
    prisma.lead.count({ where: { status: "NEW" } }),
    prisma.lead.count({ where: { status: "CONTACTED" } }),
    prisma.lead.count({ where: { status: "SITE_VISIT" } }),
    prisma.lead.count({ where: { status: "WON" } }),
    prisma.lead.count({ where: { status: "LOST" } }),
  ]);

  return {
    total,
    newLeads,
    contacted,
    siteVisit,
    won,
    lost,
    conversionRate: total > 0 ? Math.round((won / total) * 100) : 0,
  };
}
