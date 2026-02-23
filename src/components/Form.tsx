import { FunctionComponent, ChangeEvent, SubmitEvent } from "react"

const Form: FunctionComponent<Props> = ({ query, setQuery, search }) => {
	function handleChange(e: ChangeEvent) {
		const target = e.target as HTMLInputElement
		setQuery(target.value)
	}

	function handleSubmit(e: SubmitEvent) {
		e.preventDefault()
		search(query)
		setQuery("")
	}

  return (
	<div>
		<form onSubmit={handleSubmit}>
			<input type="text" value={query} onChange={handleChange} placeholder="Enter Title" />
			<input type="submit" value="Submit" />
		</form>
	</div>
  )
}

interface Props {
	query: string,
	setQuery: Function,
	search: Function
}

export default Form