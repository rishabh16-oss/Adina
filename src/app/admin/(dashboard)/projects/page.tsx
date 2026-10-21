import { getProjects } from "@/services/content.service";
import { ProjectManager } from "@/components/admin/ProjectManager";

export default async function AdminProjectsPage() {
  const projects = await getProjects();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
          Projects Portfolio Management
        </h1>
        <p className="text-xs sm:text-sm text-slate-400 mt-1">
          Add new commissioned installations across Ghaziabad & NCR, update highlights, and remove projects.
        </p>
      </div>

      <ProjectManager initialProjects={projects as any} />
    </div>
  );
}
