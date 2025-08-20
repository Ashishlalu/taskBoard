// import { v4,uuidv4 } from "uuid";

const data = {
    tasks:{
        'task-1': { id: 'task-1', content: 'Design the UI',columnId:'column-1' },
        'task-2': { id: 'task-2', content: 'Set up the backend',columnId:'column-1' },
        'task-3': { id: 'task-3', content: 'Write tests for the API',columnId:'column-1' },
        'task-4': { id: 'task-4', content: 'Build the drag-and-drop feature',columnId:'column-2' },
        'task-5': { id: 'task-5', content: 'Create a logo for the app',columnId:'column-3' },
    },
    columns: {
        'column-1': { id: 'column-1', title: 'To Do', taskIds: ['task-1', 'task-2'] },
        'column-2': { id: 'column-2', title: 'In Progress', taskIds: ['task-3'] },
        'column-3': { id: 'column-3', title: 'Done', taskIds: ['task-4', 'task-5'] },
    },
    columnOrder: ['column-1', 'column-2', 'column-3'],
}
export default data;