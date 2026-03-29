import {ChangeEvent, KeyboardEvent, useRef} from 'react';
import {FilterValuesType} from './App';
import * as React from "react";

type TaskType = {
    id: string
    title: string
    isDone: boolean
}

type PropsType = {
    title: string
    tasks: Array<TaskType>
    removeTask: (taskId: string) => void
    changeFilter: (value: FilterValuesType) => void
    addTask: (title: string) => void
    children: React.ReactNode
}

export const Todolist = (props: PropsType) => {
    const inputRef = useRef<HTMLInputElement>(null);

    const addTask = () => {
        if (inputRef.current) {
            props.addTask(inputRef.current.value)
            inputRef.current.value = ""
        }
    }

    const onChangeHandler = (e: ChangeEvent<HTMLInputElement>) => {

    }

    const onKeyPressHandler = (e: KeyboardEvent<HTMLInputElement>) => {
        if (inputRef.current && e.key === "Enter") {
            addTask();
        }
    }

    const onAllClickHandler = () => props.changeFilter("all");
    const onActiveClickHandler = () => props.changeFilter("active");
    const onCompletedClickHandler = () => props.changeFilter("completed");


    return <div>
        <h3>{props.title}</h3>
        <div>
            <input
                ref={inputRef}
                onChange={onChangeHandler}
                onKeyPress={onKeyPressHandler}
            />
            <button onClick={() => {
                if (inputRef.current) {
                    addTask()
                }
            }}>+
            </button>
        </div>
        <ul>
            {
                props.tasks.map(t => {
                    const onClickHandler = () => props.removeTask(t.id)
                    return <li key={t.id}>
                        <input type="checkbox" checked={t.isDone}/>
                        <span>{t.title}</span>
                        <button onClick={onClickHandler}>x</button>
                    </li>
                })
            }
        </ul>
        <div>
            <button onClick={onAllClickHandler}>All</button>
            <button onClick={onActiveClickHandler}>Active</button>
            <button onClick={onCompletedClickHandler}>Completed</button>
        </div>
        <div>
            <div>{props.children}</div>
        </div>
    </div>
}
