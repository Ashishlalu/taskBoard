import React,{ useState,useCallback } from 'react'
import './App.css'
import { DndProvider } from 'react-dnd'
import { HTML5Backend } from 'react-dnd-html5-backend'
import data from './data'
import { produce } from 'immer'
import Board from './components/Board'


function App() {
  const [state, setState]= useState(data)
  const moveTask=useCallback((taskId,sourceColumnId,destinationColumnId)=>{
    setState(produce(state,(draft)=>{
      const sourseColumn= draft.columns[sourceColumnId]
      const destinationColumn= draft.columns[destinationColumnId]
      const movingTesk= draft.tasks[taskId]
      sourceColumnId.taskIds= sourseColumn.taskIds.filter(id=>id!==taskId)
      destinationColumn.taskIds.push(taskId)
      movingTesk.columnId=destinationColumnId
    }))
  },[state])

  return (
    <DndProvider backend={HTML5Backend}>
      <div className='app'>
        <header>
          <h1>Drag and Drop Board</h1>
        </header>
        <Board boardState={state} moveTask={moveTask}/>
      </div>
    </DndProvider>
  )
}

export default App
