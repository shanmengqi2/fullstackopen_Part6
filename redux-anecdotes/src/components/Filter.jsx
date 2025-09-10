// import filterReducer from "../reducers/filterReducer"
import { setFilter } from "../reducers/filterReducer"
import { useDispatch } from "react-redux"

const Filter = () => {
  const dispatch = useDispatch()

  const handleChange = (e) => {
    // input-field value is in variable event.target.value
    console.log(e.target.value)
    dispatch(setFilter(e.target.value))
  }

  const style = {
    marginBottom: 10
  }


  return (
    <div style={style}>
      filter  <input onChange={handleChange} />
    </div>
  )
}

export default Filter