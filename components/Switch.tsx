import React from 'react';

const Switch = () => {
  return (
    <div className="flex justify-center items-center pl-4">
        <label className="switch">
          <input type="checkbox" />
          <span className="slider"></span>
        </label>
      </div>
  )
}

export default Switch