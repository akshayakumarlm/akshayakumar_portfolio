import { Project } from "@/types";

export function ProjectCard( {project}: {project: Project} ) {
    return(
        <section>
            <h1>{project.title} - {project.year}</h1>
            <p> {project.description}</p>
            <div> {project.tags.map((tag)=><span className="text-xs bg-zinc-100 text-zinc-600 px-3 py-1 rounded-full" key={tag} >{tag}</span>)}</div >
        </section>
    )
}