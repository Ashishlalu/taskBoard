import React from 'react'
import Column from './Column'
import '../App.css'

const Board=({ boardState, moveTask }) => {
    return(
        <div className='board-container'>
            {
                boardState.columnOrder.map((columnId) => {
                    const column= boardState.columns[columnId]
                    const tasks= column.taskIds.map(taskId => boardState.tasks[taskId])
                    return (
                        <Column 
                            key={column.id} 
                            column={column} 
                            tasks={tasks} 
                            moveTask={moveTask} 
                        />
                    )
                })
            }
        </div>
    )
}


export default Board