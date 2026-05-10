import React from 'react'
import styles from '../styles/AddProjectForm.module.css'

function AddProjectForm(){
    return (
        <section className={styles.formSection}>
            <h2>Add New Project</h2>

            <form>
                <div className={styles.formGroup}>
                    <label>Title:</label>
                    <input type="text" />
                </div>

                <div className={styles.formGroup}>
                    <label>Description:</label>
                    <TextArea />
                </div>

                <button className={styles.submitButton} type="submit">Add</button>
            </form>
        </section>
    )
}

function TextArea(){
    return (
        <textarea className={styles.textArea}></textarea>
    )
}

export default AddProjectForm