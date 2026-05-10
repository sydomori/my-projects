import ProjectCard from "./ProjectCard"

function ProjectList(){
    return (
        <div>
            <input type="text" placeholder="search projects..." />
            <ProjectCard />
            <ProjectCard />
            <ProjectCard />
        </div>
    )
}

export default ProjectList