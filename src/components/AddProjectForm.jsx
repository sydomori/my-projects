import React from 'react'

function AddProjectForm(){
    return (
        <section className='form-section'>
            <h2>Add New Project</h2>

            <form>
                <label>Title:</label>
                <input type="text" />

                <label>Description:</label>
                <TextArea />

                <button type="submit">Add</button>
            </form>
        </section>
    )
}

function TextArea(){
    return (
        <textarea className='text-area'></textarea>
    )
}

export default AddProjectForm