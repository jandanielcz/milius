import {defineStore} from "pinia";
import {type Ref, ref} from "vue";
import type {Task} from "@/services/api.ts";


const useMiliusStore = defineStore('milius', () => {
    const tasks: Ref<Task[]> = ref([])
    const filtered = ref(null)
    const tasksFetchedInitially = ref(false)
    const filterValues = ref(
        {lower: true, normal: true, higher: true}
    )

    const formValues = ref(structuredClone(defaultFormValues))

    // TODO:
    const pushTasks = (newTasks: any) => {
        tasks.value = newTasks
    }

    const addTask = (newTask: Task) => {
        tasks.value.unshift(newTask)
    }

    const updateTask = (task: Task) => {
        removeTaskById(task.id)
        addTask(task)
    }

    const getTaskById = (id: String) => {

        return tasks.value.find((oneTask: Task) => {
            return oneTask.id == id
        })
    }

    const getTasks = () => {

        return tasks.value.filter((oneTask: Task) => {
            return filterValues.value[oneTask.priority] == true
        })
    }

    const removeTaskById = (id: String) => {
        tasks.value = tasks.value.filter((one: Task) => {
            return one.id !== id
        })
    }

    const resetForm = () => {
        formValues.value = structuredClone(defaultFormValues)
    }

    return {
        tasks, getTasks, pushTasks, formValues, resetForm, addTask, tasksFetchedInitially,
        removeTaskById, filterValues, getTaskById, updateTask
    }
})

const defaultFormValues = {
    title: "",
    content: "",
    priority: "normal"
}

export {useMiliusStore}