import { projects } from "@/content/projects";
import { ProjectCard } from "./ProjectCard";

export function ProjectsSection() {
    return(
        <section id="projects" className="max-w-4xl mx-auto px-6">
            <h1 className="text-5xl font-bold tracking-tight text-zinc-900 mb-6"> Projects </h1>
            <div>
                {projects.map((project)=> <div key={project.id}><ProjectCard project={project} /></div>)}
            </div>
        </section>
    )
}