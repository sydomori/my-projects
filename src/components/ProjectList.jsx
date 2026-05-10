import ProjectCard from "./ProjectCard"
import styles from "../styles/ProjectList.module.css"

function ProjectList({projects}){
    return (
        <div className={styles.projectList}>
            <input className={styles.searchInput} type="text" placeholder="Search projects..." />
            {projects.map((project) => (
                <ProjectCard key={project.id} title={project.name} description={project.description} image={project.image} />
            ))}
        </div>
    )
}

export default ProjectList