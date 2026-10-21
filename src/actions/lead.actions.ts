"use server";

import { revalidatePath } from "next/cache";
import { createLead, updateLeadStatus, addLeadNote } from "@/services/lead.service";
import {
  contactFormSchema,
  quoteFormSchema,
  calculatorLeadSchema,
  leadStatusUpdateSchema,
  leadNoteSchema,
} from "@/lib/validations";
import { requireRole } from "@/lib/auth";
import { LeadStatus } from "@/types";

export async function submitContactForm(formData: unknown) {
  try {
    const parsed = contactFormSchema.parse(formData);
    const lead = await createLead({
      name: parsed.name,
      phone: parsed.phone,
      email: parsed.email,
      city: parsed.city,
      customerType: parsed.customerType,
      message: parsed.message,
      source: "contact_form",
    });

    revalidatePath("/admin/leads");
    return { success: true, leadId: lead.id };
  } catch (err: any) {
    return {
      success: false,
      error: err?.errors?.[0]?.message || err?.message || "Failed to submit message",
    };
  }
}

export async function submitQuoteForm(formData: unknown) {
  try {
    const parsed = quoteFormSchema.parse(formData);
    const lead = await createLead({
      name: parsed.name,
      phone: parsed.phone,
      email: parsed.email,
      city: parsed.city,
      customerType: parsed.customerType,
      monthlyBill: parsed.monthlyBill,
      roofArea: parsed.roofArea,
      message: parsed.message,
      source: "quote_form",
    });

    revalidatePath("/admin/leads");
    return { success: true, leadId: lead.id };
  } catch (err: any) {
    return {
      success: false,
      error: err?.errors?.[0]?.message || err?.message || "Failed to submit quote request",
    };
  }
}

export async function submitCalculatorLead(formData: unknown) {
  try {
    const parsed = calculatorLeadSchema.parse(formData);
    const message = `Calculator submission: Est. ${parsed.recommendedKw || 3} kW plant for ₹${parsed.monthlyBill}/mo bill on ${parsed.roofArea} sq ft roof.`;
    const lead = await createLead({
      name: parsed.name,
      phone: parsed.phone,
      city: parsed.city,
      monthlyBill: parsed.monthlyBill,
      roofArea: parsed.roofArea,
      message,
      source: "solar_calculator",
    });

    revalidatePath("/admin/leads");
    return { success: true, leadId: lead.id };
  } catch (err: any) {
    return {
      success: false,
      error: err?.errors?.[0]?.message || err?.message || "Failed to submit calculator lead",
    };
  }
}

export async function updateLeadStatusAction(leadId: string, status: LeadStatus) {
  try {
    await requireRole(["SUPER_ADMIN", "SALES"]);
    const parsed = leadStatusUpdateSchema.parse({ leadId, status });
    await updateLeadStatus(parsed.leadId, parsed.status);
    revalidatePath("/admin/leads");
    revalidatePath("/admin");
    return { success: true };
  } catch (err: any) {
    return { success: false, error: err.message };
  }
}

export async function addLeadNoteAction(leadId: string, body: string) {
  try {
    const session = await requireRole(["SUPER_ADMIN", "SALES", "EDITOR"]);
    const parsed = leadNoteSchema.parse({ leadId, body });
    await addLeadNote(parsed.leadId, session.id, parsed.body);
    revalidatePath("/admin/leads");
    return { success: true };
  } catch (err: any) {
    return { success: false, error: err.message };
  }
}
