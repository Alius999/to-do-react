import React, { useState} from 'react'
import styles from './ToDo.module.css'
import { useToDoStore } from '../toDoStore.js';

export default function ToDO() {

    const { tasks, addTask, completedTasks, moveTask, removeTask, editTask } = useToDoStore();
    const [taskValue, setTaskValue] = useState('');
    const [editTaskValue, setEditTaskValue] = useState(false);
    // const [itemTaskId, setItemTaskId] = useState('');
    const [editTaskText, setEditTaskText] = useState('');
    const [editTaskId, setEditTaskId] = useState('');

    console.log(tasks);

    const handleEditTask = (id, newTask) => {
        setEditTaskId(null);
        setEditTaskText('');
        setEditTaskValue(false);
        editTask(id, newTask);
    }

    const handleAddTask = (e) => {
        e.preventDefault();
        addTask(taskValue);
        setTaskValue('');
    }

    const handleKeyDown = (e) => {
        if (e.key === 'Enter'&& !e.shiftKey) {
            e.preventDefault();
            handleAddTask(e);
        }
    }

    const onDragStart = (e, taskId, sourceColumn) => {
        e.dataTransfer.setData('text/plain', taskId);
        e.dataTransfer.setData('text/source-column', sourceColumn);
    }

    const onDragOver = (e) => {
        e.preventDefault();
    }

    const onDrop = (e, targetColumn) => {
        e.preventDefault();
        const sourceColumn = e.dataTransfer.getData('text/source-column');
        if (!sourceColumn || sourceColumn === targetColumn) {
            return;
        }
        moveTask(e.dataTransfer.getData('text/plain'));
        console.log(completedTasks);
    }

    return (
        <div className={styles.todoPage}>
            <ul className={styles.todoList} onDragOver={onDragOver} onDrop={(e) => onDrop(e, 'tasks')}>
                {tasks.sort((a, b) => a.createdAt - b.createdAt).map((item) => {
                    return(
                        editTaskId === item.id ? (
                            <li key={item.id} className={styles.todoListItem}>
                                <textarea type="text" value={editTaskText} 
                                    onChange={(e) => setEditTaskText(e.target.value)} 
                                    className={styles.editInput}/>
                                <button onClick={() => handleEditTask(item.id, editTaskText)} 
                                    className={styles.saveButton}>Save</button>
                                <button onClick={() => {
                                    setEditTaskId(null);
                                    setEditTaskText('');
                                }} className={styles.cancelButton}>Cancel</button>
                            </li>
                        ) : (<li key={item.id} className={styles.todoListItem} 
                            onDragStart={(e) => onDragStart(e, item.id, 'tasks')} draggable={true}>
                            <p className={styles.itemText}>{item.task}</p>
                            <svg className={styles.deleteIcon} onClick={() => removeTask(item.id)} width="683" height="683" viewBox="0 0 683 683" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M319.066 29.3333C234.8 35.8666 156 76 102.4 140C50.6665 201.733 24.1331 281.733 29.3331 360.267C33.9998 
                                    428.533 58.9331 490.8 102.4 542.667C143.6 591.867 202.933 629.067 265.2 644.533C314.4 656.933 369.066 656.933 417.333 
                                    644.667C480.133 628.8 539.066 591.867 580.266 542.667C632 481.067 658.533 400.933 653.333 322.4C650.266 278.4 641.2 
                                    243.733 622.133 204.667C581.2 120.667 505.6 59.7333 414.4 37.3333C386 30.4 347.866 27.2 319.066 29.3333ZM387.066 
                                    75.2C422.133 81.8666 450.933 92.6666 480 110.133C541.866 147.333 585.866 206.933 603.2 276.8C609.2 301.2 610 308.533 
                                    610 341.333C610 374.133 609.2 381.467 603.2 405.867C576.266 514.8 485.2 595.333 373.333 609.2C358.8 611.067 323.866 611.067 
                                    309.333 609.2C197.466 595.333 106.4 514.8 79.4665 405.867C73.4665 381.467 72.6665 374.133 72.6665 341.333C72.6665 308.533 
                                    73.4665 301.2 79.4665 276.8C104.533 175.333 186.133 97.2 288.666 76.6666C308.266 72.8 316.533 72.1333 346 72.6666C366 
                                    72.9333 379.066 73.7333 387.066 75.2Z" fill="currentColor"/>
                                <path d="M211.333 200.533C205.866 202.933 200.266 209.733 199.199 215.333C197.066 227.2 195.866 225.6 255.733 285.6L311.333 
                                    341.333L255.733 396.933C195.599 457.2 197.066 455.467 199.333 467.6C200.533 474.133 208.533 482.133 215.066 483.333C227.199 
                                    485.6 225.466 487.067 285.733 426.933L341.333 371.333L397.066 426.933C457.199 487.067 455.466 485.6 467.599 483.333C474.133 
                                    482.133 482.133 474.133 483.333 467.6C485.599 455.467 487.066 457.2 426.933 396.933L371.333 341.333L426.933 285.6C487.066 
                                    225.467 485.599 227.2 483.333 215.067C482.133 208.533 474.133 200.533 467.599 199.333C455.466 197.067 457.199 195.6 396.933 
                                    255.733L341.333 311.333L286.266 256.4C256.133 226.133 229.599 200.8 227.599 200C222.533 198.133 216.266 198.4 211.333 
                                    200.533Z" fill="currentColor"/>
                            </svg>
                            <button onClick={() => {
                                    setEditTaskId(item.id);
                                    setEditTaskText(item.task)}} 
                                    className={styles.editButton}>Edit</button>
                        </li>)
                    )
                })}
            </ul>
            <ul className={styles.completedList} onDragOver={onDragOver} onDrop={(e) => onDrop(e, 'completed')}>
                {completedTasks.map((item) => {
                    return(
                        <li key={item.id} className={styles.completedListItem} 
                            onDragStart={(e) => onDragStart(e, item.id, 'completed')} draggable={true}>
                            <p className={styles.itemText}>{item.task}</p>
                            <svg className={styles.deleteIcon} onClick={() => removeTask(item.id)} width="683" height="683" viewBox="0 0 683 683" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M319.066 29.3333C234.8 35.8666 156 76 102.4 140C50.6665 201.733 24.1331 281.733 29.3331 360.267C33.9998 
                                    428.533 58.9331 490.8 102.4 542.667C143.6 591.867 202.933 629.067 265.2 644.533C314.4 656.933 369.066 656.933 417.333 
                                    644.667C480.133 628.8 539.066 591.867 580.266 542.667C632 481.067 658.533 400.933 653.333 322.4C650.266 278.4 641.2 
                                    243.733 622.133 204.667C581.2 120.667 505.6 59.7333 414.4 37.3333C386 30.4 347.866 27.2 319.066 29.3333ZM387.066 
                                    75.2C422.133 81.8666 450.933 92.6666 480 110.133C541.866 147.333 585.866 206.933 603.2 276.8C609.2 301.2 610 308.533 
                                    610 341.333C610 374.133 609.2 381.467 603.2 405.867C576.266 514.8 485.2 595.333 373.333 609.2C358.8 611.067 323.866 611.067 
                                    309.333 609.2C197.466 595.333 106.4 514.8 79.4665 405.867C73.4665 381.467 72.6665 374.133 72.6665 341.333C72.6665 308.533 
                                    73.4665 301.2 79.4665 276.8C104.533 175.333 186.133 97.2 288.666 76.6666C308.266 72.8 316.533 72.1333 346 72.6666C366 
                                    72.9333 379.066 73.7333 387.066 75.2Z" fill="currentColor"/>
                                <path d="M211.333 200.533C205.866 202.933 200.266 209.733 199.199 215.333C197.066 227.2 195.866 225.6 255.733 285.6L311.333 
                                    341.333L255.733 396.933C195.599 457.2 197.066 455.467 199.333 467.6C200.533 474.133 208.533 482.133 215.066 483.333C227.199 
                                    485.6 225.466 487.067 285.733 426.933L341.333 371.333L397.066 426.933C457.199 487.067 455.466 485.6 467.599 483.333C474.133 
                                    482.133 482.133 474.133 483.333 467.6C485.599 455.467 487.066 457.2 426.933 396.933L371.333 341.333L426.933 285.6C487.066 
                                    225.467 485.599 227.2 483.333 215.067C482.133 208.533 474.133 200.533 467.599 199.333C455.466 197.067 457.199 195.6 396.933 
                                    255.733L341.333 311.333L286.266 256.4C256.133 226.133 229.599 200.8 227.599 200C222.533 198.133 216.266 198.4 211.333 
                                    200.533Z" fill="currentColor"/>
                            </svg>
                        </li>
                    )
                })}
            </ul>
            <form onSubmit={handleAddTask} className={styles.todoForm}>
                <textarea name="taskinput" id="" cols="30" rows="10" 
                    placeholder='Enter your task' value={taskValue} 
                    onInput={(e) => setTaskValue(e.target.value)}
                    onKeyDown={handleKeyDown}/>
                <button type="submit">Add Task</button>
            </form>
        </div>
    )
}