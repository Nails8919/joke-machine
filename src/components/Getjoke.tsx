import { useEffect, useState } from "react"

// Definition of the Joke interface
interface Joke {
    id: string,
    joke: string,
    status: number
}

// Definition of the props for Getjoke component
interface getJokeComponent {
    addNewJoke: (theJoke: Joke) => void
}

// Getjoke component definition
const Getjoke = ({ addNewJoke }: getJokeComponent) => {
    //temp state to hold the new joke
const [newJoke, setNewJoke] = useState<Joke>()


// Function to fetch a new joke from the given URL
    const getNewJoke = (url: string) => {
        fetch(url, {
            headers: {
                "Accept": "application/json"
            }
        }).then(res => res.json())
            .then((data: Joke) => {
                setNewJoke(data)
            })
    }

// useEffect to fetch a joke when the component mounts
    useEffect(() => {
        const URL = "https://icanhazdadjoke.com/"
        getNewJoke(URL)
    }, [])

// Handler for refreshing the joke
    const handleRefreshJoke = () => {
        getNewJoke("https://icanhazdadjoke.com/")
    }

const handleAddJoke = () => {
    addNewJoke(newJoke)
}

// body of the webpage interface
    return (
        <div className="flex flex-col w-5/8 bg-slate-100 p-4 rounded-md shadow-md">
            <h1 className="text-lg mb-6 text-center">{newJoke?.joke}</h1>
            <div className="flex justify-end">
                <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded hover:cursor-pointer hover:bg-red-400" onClick={handleRefreshJoke}>
                    Get a new Joke
                </button>
                <button className="bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded ml-4 hover:cursor-pointer hover:bg-red-400" onClick={handleAddJoke}>
                    Add to Library
                </button>
            </div>
        </div>
    )
}

export default Getjoke