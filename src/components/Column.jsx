import React from 'react'
import { useDrop } from 'react-dnd'
import TaskCard from './TaskCard'
import '../App.css'
import { ItemTypes } from '../constants/ItemTypes'

const Column=({column,tasks,moveTask})=>{
    const [{isOver},drop]= useDrop({
        accept: ItemTypes.TASK,
        drop: (item,monitor) => {
            console.log(`Dropped task ${item.id} from column ${item.currentColumnId} to column ${column.id}`);
            
            moveTask(item.id, item.currentColumnId, column.id)
        },
        collect: (monitor) => ({
            isOver: monitor.isOver(),
            canDrop: monitor.canDrop(),
        }),
    })

    return(
        <div ref={drop} className={`column ${isOver? 'is-over' : ''}`}>
            <h3>{column.title}</h3>
            <div className='task-list'>
                {
                    tasks.map((task, index) => (
                        <TaskCard 
                            key={task.id} 
                            task={task} 
                            index={index} 
                            currentColumnId={column.id}
                        />
                    ))
                }
            </div>
        </div>
    )
}
export default Column