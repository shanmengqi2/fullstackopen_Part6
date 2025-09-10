import PropTypes from 'prop-types'
import NotificationContext from '../NotificationContext'
import { useContext } from 'react'

const AnecdoteForm = ({ addAnecdoteMutation }) => {
  const [, notificationDispatch] = useContext(NotificationContext)
  const onCreate = (event) => {
    event.preventDefault()
    const content = event.target.anecdote.value
    event.target.anecdote.value = ''
    addAnecdoteMutation.mutate(content, {
      onError: (error) => {
        notificationDispatch({ type: 'SET_NOTIFICATION', payload: error.response.data.error })
      },
    })
  }

  return (
    <div>
      <h3>create new</h3>
      <form onSubmit={onCreate}>
        <input name='anecdote' />
        <button type="submit">create</button>
      </form>
    </div>
  )
}

AnecdoteForm.propTypes = {
  addAnecdoteMutation: PropTypes.object.isRequired
}

export default AnecdoteForm
