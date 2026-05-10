import ProjectCard from "./ProjectCard"
import styles from "../styles/ProjectList.module.css"
import SearchBar from "./SearchBar"

function ProjectList({projects}){
    return (
        <div className={styles.projectList}>
            <SearchBar />
            {projects.map((project) => (
                <ProjectCard key={project.id} title={project.title} description={project.description} image={project.image} />
            ))}
        </div>
    )
}

export default ProjectList