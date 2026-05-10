import './App.css'
import Header from './components/Header'
import AddProjectForm from './components/AddProjectForm'
import ProjectList from './components/ProjectList'
import { projects } from './projects'
import { useState } from 'react'

function App() {

  //store what user types in searchbox
  const [searchQuery, setSearchQuery] = useState('')
  
  return (
    <>
      <Header />
      <AddProjectForm />
      <ProjectList projects={projects} />
    </>
  )
}

export default App
