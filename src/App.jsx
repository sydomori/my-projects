import './App.css'
import Header from './components/Header'
import AddProjectForm from './components/AddProjectForm'
import ProjectList from './components/ProjectList'
import { projects as initialProjects } from './projects'
import { useState } from 'react'




function App() {

  //store what user types in searchbox
  const [searchQuery, setSearchQuery] = useState('')
  //add new project
  const [projects, setProjects] = useState(initialProjects)
  const addProject = (newProject) => {
   setProjects(prevProjects => [...prevProjects, newProject]) 
  }
  return (
    <>
      <Header />
      <AddProjectForm onAddProject={addProject} />
      <ProjectList projects={projects} searchQuery={searchQuery} onSearch={setSearchQuery} />
    </>
  )
}

export default App
