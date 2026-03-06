import './App.css'
import Country from './components/Country';
import Users from './components/Users';


const userPromise = fetch("http://localhost:3000/users").then(res => res.json());


const countryPromise = fetch("http://localhost:3000/country").then(res => res.json())

function App() {

  return (
    <>
      
      <h1>User Management Application</h1>
      <Users userPromise={userPromise}></Users>
      <Country countryPromise={countryPromise}></Country>
      
    </>
  )
}

export default App
