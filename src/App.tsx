import { useState } from "react"
import Getjoke from "./components/Getjoke"
import Jokegrid from "./components/Jokegrid"

const App = () => {
interface Joke {
  id: string,
  joke: string,
  status: number
}
// State to hold the constructed joke
const [jokes, setJokes] = useState<Joke[] | []>()

const addNewJoke= (theJoke:Joke): void => {
  setJokes([...jokes, theJoke])
}

// Main application return
  return (
    <div className="h-screen w-screen flex flex-col items-center">
      <h1 className="text-3xl my-8 font-bold underline">
        Joke Box
      </h1>
      <Getjoke addNewJoke={addNewJoke} />
      <Jokegrid />
    </div>
  )
}

export default App