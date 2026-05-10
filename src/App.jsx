import './App.css'
import Header from './components/Header'
import AddProjectForm from './components/AddProjectForm'
import ProjectList from './components/ProjectList'
import { projects } from './projects'

function App() {
  return (
    <>
      <Header />
      <AddProjectForm />
      <ProjectList projects={projects} />
    </>
  )
}

export default App
