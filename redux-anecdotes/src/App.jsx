import { useEffect } from 'react'
import AnecdoteForm from './components/AnecdoteForm'
import AnecdoteList from './components/AnecdoteList'
import Filter from './components/Filter'
import Notification from './components/Notification'

import { useDispatch } from 'react-redux'
import { initializeAnecdotes } from './reducers/anecdoteReducer'

const App = () => {
  const dispatch = useDispatch()
  useEffect(() => {
    // // Fetch initial anecdotes from the server
    // const fetchAnecdotes = async () => {
    //   const anecdotes = await anecdoteService.getAllAnecdotes()
    //   // Dispatch an action to store the anecdotes in the Redux store
    //   dispatch(setAnecdotes(anecdotes))
    // }
    // fetchAnecdotes()
    dispatch(initializeAnecdotes())
  }, [])

  return (
    <div>
      <h2>Anecdotes</h2>
      <Notification />
      <Filter />
      <AnecdoteList />
      <AnecdoteForm />
    </div>
  )
}

export default App