import React from 'react'
import { useState } from 'react'
import style from "./App.module.css"

const App = () => {

  const [name, setName] = useState([
    { id: crypto.randomUUID(), data: 1 },
    { id: crypto.randomUUID(), data: 2 },
    { id: crypto.randomUUID(), data: 3 },
    { id: crypto.randomUUID(), data: 4 },
  ]);


  let fun = () => {
    setName((prev) => {
      return (
        [
          ...prev,
          {
            id: crypto.randomUUID(),
            data: Math.floor(Math.random() * (50 - 5 + 1)) + 5
          }
        ]
      )
    })
  }

  return (
    <div className={style.container}>
      <button onClick={() => fun()} className={style.btn}>Add</button>
      <ul>
        {name.map((elm) => {
          return (
            <li key={elm.id}>{elm.data}</li>
          )
        })}
      </ul>
    </div>
  )
}

export default App

