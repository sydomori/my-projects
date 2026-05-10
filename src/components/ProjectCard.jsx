import React from 'react'
import styles from '../styles/ProjectCard.module.css'

function ProjectCard({title, description, image}) {
    return (
        <div className={styles.projectCard}>
            <div className={styles.imagePlaceholder}>
                <img src={image} alt={title} />
            </div>

            <div className={styles.projectInfo}>
                <h3>{title}</h3>
                <p>{description}</p>
            </div>
        </div>
    )
}

export default ProjectCard
