import React from 'react'
import "./reusable.scss"
function CustomHeading({title=""}) {
  return (
    <div className='custom-heading'>
      <h1>{title}</h1>
      <div className="heading-border-top"></div>
      <div className="heading-border"></div>
    </div>
  )
}

export default CustomHeading
