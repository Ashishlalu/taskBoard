import React from 'react'
import { useDrag } from 'react-dnd'
import '../App.css'
import { ItemTypes } from '../constants/ItemTypes'

const TaskCard=({ task ,currentColumnId}) =>{
    const [{ isDragging }, drag] = useDrag({
    type: ItemTypes.TASK,
    item: {id: task.id,currentColumnId},
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
    })

  return (
    <div ref={drag} className={`task-card ${isDragging ? 'dragging' : ''}`} style={{ opacity: isDragging ? 0.5 : 1 }}>
        {task.content}
    </div>
  )
}

export default TaskCard