
const fetchAll = async () => {
    const url = "http://127.0.0.1/tasks";
    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`Response status: ${response.status}`);
        }

        let res = await response.json() as TasksResponse;
        return res.items
    } catch (error) {
        console.error(error.message);
    }
}

const add = async (newTask: Task) => {
    const url = "http://127.0.0.1/tasks";
    try {
        const response = await fetch(url, {
            method: "POST",
            body: JSON.stringify(newTask),
            headers: {
                'Accept': 'application/json',
                'Content-Type': 'application/json'
            }
        });
        if (!response.ok) {
            throw new Error(`Response status: ${response.status}`);
        }

        return await response.json() as Task
    } catch (error) {
        console.error(error.message);
    }
}

const update = async (newTask: Task) => {
    const url = `http://127.0.0.1/tasks/${newTask.id}`;
    const body = Object.assign({}, newTask)
    delete body.id
    try {
        const response = await fetch(url, {
            method: "PUT",
            body: JSON.stringify(body),
            headers: {
                'Accept': 'application/json',
                'Content-Type': 'application/json'
            }
        });
        if (!response.ok) {
            throw new Error(`Response status: ${response.status}`);
        }

        return await response.json() as Task
    } catch (error) {
        console.error(error.message);
    }
}

const deleteTask = async (id: String) => {
    const url = `http://127.0.0.1/tasks/${id}`;
    try {
        const response = await fetch(url, {
            method: "DELETE",
            headers: {
                'Accept': 'application/json',
                'Content-Type': 'application/json'
            }
        });
        if (!response.ok) {
            throw new Error(`Response status: ${response.status}`);
        }

        return
    } catch (error) {
        console.error(error.message);
    }
}

export type Task = {
    id?: string,
    title: string,
    content: string,
    priority: "lower" | "normal" | "higher",
}

type TasksResponse = {
    count: Number,
    items: Task[],
}

export {fetchAll, add, deleteTask, update}