"use client";

import { useState } from "react";
import { createProjectAction, deleteProjectAction } from "@/actions/content.actions";
import { Plus, Trash2, FolderGit2, Zap, MapPin, ArrowRight } from "lucide-react";
import Link from "next/link";
import { SafeImage } from "@/components/ui/SafeImage";

interface Project {
  id: string;
  slug: string;
  title: string;
  location: string;
  type: string;
  capacityKw: number;
  summary: string;
  content: string;
  coverImage: string;
  isFeatured: boolean;
}

export function ProjectManager({ initialProjects }: { initialProjects: Project[] }) {
  const [projects, setProjects] = useState<Project[]>(initialProjects);
  const [showAddModal, setShowAddModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    title: "",
    slug: "",
    location: "Ghaziabad, UP",
    type: "RESIDENTIAL",
    capacityKw: 10,
    summary: "",
    content: "",
    coverImage: "/images/commercial-rooftop-plant.jpg",
    isFeatured: true,
  });

  async function handleAdd(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");

    const res = await createProjectAction(formData);
    setLoading(false);

    if (res.success && res.project) {
      setProjects([res.project as any, ...projects]);
      setShowAddModal(false);
      setFormData({
        title: "",
        slug: "",
        location: "Ghaziabad, UP",
        type: "RESIDENTIAL",
        capacityKw: 10,
        summary: "",
        content: "",
        coverImage: "/images/commercial-rooftop-plant.jpg",
        isFeatured: true,
      });
    } else {
      setError(res.error || "Failed to add project");
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("Are you sure you want to delete this project?")) return;
    setProjects(projects.filter((p) => p.id !== id));
    await deleteProjectAction(id);
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <FolderGit2 className="w-5 h-5 text-amber-400" />
            <span>Commissioned Projects ({projects.length})</span>
          </h2>
          <p className="text-xs text-slate-400">
            Showcase completed residential, industrial, and agricultural installations.
          </p>
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          className="solar-gradient text-white font-bold text-xs px-4 py-2.5 rounded-xl shadow-md flex items-center gap-1.5 hover:brightness-105 active:scale-95 transition-all"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Project</span>
        </button>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((p) => (
          <div
            key={p.id}
            className="bg-slate-950 border border-slate-800 rounded-3xl overflow-hidden flex flex-col justify-between"
          >
            <div>
              <div className="aspect-[16/10] bg-slate-900 relative">
                <SafeImage
                  src={p.coverImage}
                  alt={p.title}
                  fallbackSrc="/images/solar-fallback.jpg"
                  className="w-full h-full object-cover"
                  wrapperClassName="w-full h-full"
                />
                <div className="absolute top-3 left-3 bg-slate-950/80 backdrop-blur-md text-amber-400 text-xs font-bold px-2.5 py-1 rounded-lg border border-slate-700 flex items-center gap-1">
                  <Zap className="w-3.5 h-3.5 fill-current" />
                  <span>{p.capacityKw} kW</span>
                </div>
                <button
                  onClick={() => handleDelete(p.id)}
                  className="absolute top-3 right-3 bg-red-950/80 hover:bg-red-900 text-red-300 p-1.5 rounded-lg border border-red-800 transition-colors"
                  title="Delete Project"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="p-5 space-y-2">
                <div className="flex items-center gap-1 text-[11px] text-slate-400">
                  <MapPin className="w-3.5 h-3.5 text-amber-500" />
                  <span>{p.location}</span>
                </div>
                <h3 className="font-bold text-white text-base line-clamp-1">
                  {p.title}
                </h3>
                <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">
                  {p.summary}
                </p>
              </div>
            </div>

            <div className="p-5 pt-0 border-t border-slate-800/80 flex items-center justify-between mt-3">
              <span className="text-[10px] uppercase font-bold text-slate-400 bg-slate-900 px-2 py-0.5 rounded">
                {p.type}
              </span>
              <Link
                href={`/projects/${p.slug}`}
                target="_blank"
                className="text-amber-400 text-xs font-semibold hover:underline flex items-center gap-1"
              >
                <span>Live View</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        ))}
      </div>

      {/* Add Project Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-950 border border-slate-800 rounded-3xl p-6 sm:p-8 max-w-xl w-full max-h-[90vh] overflow-y-auto space-y-5 animate-in fade-in">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <Plus className="w-4 h-4 text-amber-400" />
                <span>Add Commissioned Solar Project</span>
              </h3>
              <button
                onClick={() => setShowAddModal(false)}
                className="text-slate-400 hover:text-white text-sm"
              >
                ✕
              </button>
            </div>

            {error && (
              <div className="p-3 bg-red-900/50 border border-red-700 text-red-200 text-xs rounded-xl">
                {error}
              </div>
            )}

            <form onSubmit={handleAdd} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Project Title *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. 25 kW Residential Pergola - Indirapuram"
                  value={formData.title}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      title: e.target.value,
                      slug: e.target.value.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
                    })
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Location (Ghaziabad / NCR) *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Raj Nagar Extension, Ghaziabad"
                    value={formData.location}
                    onChange={(e) =>
                      setFormData({ ...formData, location: e.target.value })
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    System Capacity (kW) *
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    required
                    value={formData.capacityKw}
                    onChange={(e) =>
                      setFormData({ ...formData, capacityKw: Number(e.target.value) })
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Category Type
                  </label>
                  <select
                    value={formData.type}
                    onChange={(e) =>
                      setFormData({ ...formData, type: e.target.value })
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
                  >
                    <option value="RESIDENTIAL">RESIDENTIAL</option>
                    <option value="COMMERCIAL">COMMERCIAL</option>
                    <option value="INDUSTRIAL">INDUSTRIAL</option>
                    <option value="AGRICULTURAL">AGRICULTURAL</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    URL Slug
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.slug}
                    onChange={(e) =>
                      setFormData({ ...formData, slug: e.target.value })
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-300 font-mono focus:outline-none focus:ring-2 focus:ring-amber-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Cover Photo Image URL *
                </label>
                <input
                  type="url"
                  required
                  placeholder="https://images.unsplash.com/..."
                  value={formData.coverImage}
                  onChange={(e) =>
                    setFormData({ ...formData, coverImage: e.target.value })
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Summary / Savings Highlights *
                </label>
                <textarea
                  required
                  rows={2}
                  placeholder="e.g. 10 kW rooftop system slashing monthly power bills by ₹8,000 with net metering..."
                  value={formData.summary}
                  onChange={(e) =>
                    setFormData({ ...formData, summary: e.target.value })
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white focus:outline-none focus:ring-2 focus:ring-amber-500 resize-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Detailed Case Study (HTML / Paragraphs) *
                </label>
                <textarea
                  required
                  rows={4}
                  placeholder="<p>Full breakdown of panels installed, structure type, and grid connection...</p>"
                  value={formData.content}
                  onChange={(e) =>
                    setFormData({ ...formData, content: e.target.value })
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white font-mono focus:outline-none focus:ring-2 focus:ring-amber-500 resize-none"
                />
              </div>

              <div className="flex justify-end gap-3 pt-3 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-400 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="solar-gradient text-white font-bold px-6 py-2.5 rounded-xl text-xs shadow-md hover:brightness-105 active:scale-95 transition-all disabled:opacity-50"
                >
                  {loading ? "Saving Project..." : "Add Project to Showcase"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
