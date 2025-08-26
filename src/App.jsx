import React from 'react'
import Navbar from './components/Navbar'
import ListGroup from './components/ListGroup'
import ListItem from './components/ListItem'
import Form from './components/Form'

const App = () => {
  return (
    <>
      <Navbar />
      <div className="container">

        <Form />
        <ListGroup />
        <ListItem />
      </div>
    </>
  )
}

export default App
