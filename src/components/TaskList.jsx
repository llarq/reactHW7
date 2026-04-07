import React from "react";

export default class TaskList extends React.Component {
    static tasks = [
        { id: 1, text: 'Вивчити основи React' },
        { id: 2, text: 'Розібратися з класовими компонентами' },
        { id: 3, text: 'Написати тестовий додаток' },
        { id: 4, text: 'Повторити Styled Components' },
    ]

    handleDelete = id => {
        const index = TaskList.tasks.findIndex(task => task.id === id)
        if (index !== -1) {
            TaskList.tasks.splice(index, 1)
            this.forceUpdate()
        }
    }

    render () {
        return (
            <>
                <h1>Мій список завдань</h1>
                <ul>
                    {TaskList.tasks.map((task) => {
                        return (
                            <>
                            <p key={task.id}>{task.text}</p>
                            <button onClick={() => this.handleDelete(task.id)}>Видалити</button>
                            </>  
                        )
                    })}
                </ul>
                {TaskList.tasks.length === 0 && <p>Список порожній</p>}
            </>
        )
    }
}