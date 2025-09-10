import { useDispatch, useSelector } from "react-redux"
import { voteForAnecdote } from "../reducers/anecdoteReducer"
import { useMemo } from "react"
import { setNotificationWithTimeout } from "../reducers/notificationReducer"

const AnecdoteList = () => {
  const anecdotes = useSelector(state => state.anecdotes)
  const filter = useSelector(state => state.filter)

  const filteredAndSortedAnecdotes = useMemo(() => {
    let filtered = anecdotes
    if (filter !== '' && filter !== 'ALL') {
      filtered = anecdotes.filter(anecdote =>
        anecdote.content.toLowerCase().includes(filter.toLowerCase())
      )
    }
    return [...filtered].sort((a, b) => b.votes - a.votes)
  }, [anecdotes, filter])

  const dispatch = useDispatch()
  const vote = (anecdote) => {
    console.log('vote', anecdote.id)
    const newAnecdote = { ...anecdote, votes: anecdote.votes + 1 }
    dispatch(voteForAnecdote(newAnecdote))
    dispatch(setNotificationWithTimeout(`you voted '${anecdote.content}'`, 5000))
  }

  return (
    <div>
      {/* <h2>Anecdotes</h2> */}
      {
        filteredAndSortedAnecdotes.map(anecdote =>
          <div key={anecdote.id}>
            <div>
              {anecdote.content}
            </div>
            <div>
              has {anecdote.votes}
              <button onClick={() => vote(anecdote)}>vote</button>
            </div>
          </div>
        )
      }
    </div>)
}

export default AnecdoteList