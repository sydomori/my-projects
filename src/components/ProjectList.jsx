import ProjectCard from "./ProjectCard"
import styles from "../styles/ProjectList.module.css"
import SearchBar from "./SearchBar"

function ProjectList({projects, searchQuery, onSearch}){
    const filteredProjects = projects.filter((project) =>
     project.title.toLowerCase().includes(searchQuery.toLowerCase())
    )
    return (
        <div className={styles.projectList}>
            <SearchBar searchQuery={searchQuery} setSearchQuery={onSearch} />
            {filteredProjects.map((project) => (
                <ProjectCard key={project.id} 
                title={project.title} 
                description={project.description} 
                image={project.image} />
            ))}
        </div>
    )
}

export default ProjectList