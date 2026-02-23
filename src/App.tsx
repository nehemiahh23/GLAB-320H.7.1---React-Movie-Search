import { useState, useEffect } from 'react'
import type { IMovie } from './types/movieTypes.js'
import MovieDisplay from './components/MovieDisplay.js'
import Form from './components/Form.js'
import './App.css'

function App() {
	const key = "45685730"
	const [query, setQuery] = useState("")
	const [data, setData] = useState<IMovie>({
		title: "",
		poster: "",
		plot: ""
	})

	useEffect(() => {
		search("se7en")
	}, [])

	function search(q: string) {
		fetch(`http://www.omdbapi.com/?apikey=${key}&t=${q}`)
		.then(r => r.json())
		.then(movie => setData({...data, title: movie.Title, poster: movie.Poster, plot: movie.Plot}))
	}

  return (
    <>
      <Form query={query} setQuery={setQuery} search={search} />
	  <MovieDisplay {...data} />
    </>
  )
}

export default App
