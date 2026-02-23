import { FunctionComponent } from "react"
import type { IMovie } from "../types/movieTypes.js"

const MovieDisplay: FunctionComponent<IMovie> = ({ title, poster, plot }) => {
  return (
	<div>
		<h1>{title}</h1><br />
		<img src={poster} alt={`${title} Poster`} /><br />
		<p>{plot}</p>
	</div>
  )
}

export default MovieDisplay