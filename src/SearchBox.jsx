import React from 'react'

const SearchBox = (props) => {
  return (
    <div className='col col-sm-4'>
      <input 
      type="text" 
      className='form-control' 
      placeholder='type to search ...' 
      value={props.value}
      onChange={(event)=>props.setsearchvalue(event.target.value )}
      />
    </div>
  )
}

export default SearchBox
