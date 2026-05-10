import React from 'react'
import styles from '../styles/ProjectCard.module.css'

function ProjectCard() {
    return (
        <div className={styles.projectCard}>
            <div className={styles.imagePlaceholder}></div>

            <div className={styles.projectInfo}>
                <h3>Project 1</h3>
                <p>Description of the project</p>
            </div>
        </div>
    )
}

export default ProjectCard
