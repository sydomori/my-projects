import ProjectCard from "./ProjectCard"
import styles from "../styles/ProjectList.module.css"

function ProjectList(){
    return (
        <div className={styles.projectList}>
            <input className={styles.searchInput} type="text" placeholder="Search projects..." />
            <ProjectCard />
            <ProjectCard />
            <ProjectCard />
        </div>
    )
}

export default ProjectList