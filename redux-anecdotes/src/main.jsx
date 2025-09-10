import ReactDOM from 'react-dom/client'

import { Provider } from 'react-redux'
import App from './App'

import store from './store'

// const reducer = (state = {}, action) => {
//   return {
//     anecdotes: anecdoteReducer(state.anecdotes, action),
//     filter: filterReducer(state.filter, action)
//   }
// }

// const store = createStore(reducer)

ReactDOM.createRoot(document.getElementById('root')).render(
  <Provider store={store}>
    <App />
  </Provider>
)