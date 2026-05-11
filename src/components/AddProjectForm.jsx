import React from 'react'
import styles from '../styles/AddProjectForm.module.css'
import { useState } from 'react'

function AddProjectForm({onAddProject}){
    const [title, setTitle] = useState('')
    const [description, setDescription] = useState('')
    
    const handleSubmit = (e) => {
        e.preventDefault()
        onAddProject({title, description})
        setTitle('')
        setDescription('')
    }
    return (
        <section className={styles.formSection}>
            <h2 style={{ color: '#FFFFFF' }}>Add New Project</h2>

            <form onSubmit={handleSubmit}>
                <div className={styles.formGroup}>
                    <label>Title:</label>
                    <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} />
                </div>

                <div className={styles.formGroup}>
                    <label>Description:</label>
                    <TextArea value={description} onChange={(e) => setDescription(e.target.value)} />
                </div>

                <button className={styles.submitButton} type="submit">Add</button>
            </form>
        </section>
    )
}

function TextArea({value, onChange}){
    return (
        <textarea className={styles.textArea} value={value} onChange={onChange}></textarea>
    )
}

export default AddProjectForm