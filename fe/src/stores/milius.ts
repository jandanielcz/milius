import {defineStore} from "pinia";
import {type Ref, ref} from "vue";
import type {Task} from "@/services/api.ts";


const useMiliusStore = defineStore('milius', () => {
    const tasks: Ref<Task[]> = ref([])
    const filtered = ref(null)
    const tasksFetchedInitially = ref(false)

    const formValues = ref(structuredClone(defaultFormValues))

    // TODO:
    const pushTasks = (newTasks: any) => {
        tasks.value = newTasks
    }

    const addTask = (newTask: Task) => {
        tasks.value.unshift(newTask)
    }

    const getTasks = () => {
        return filtered
    }

    const removeTaskById = (id: String) => {
        tasks.value = tasks.value.filter((one: Task) => {
            return one.id !== id
        })
    }

    const resetForm = () => {
        formValues.value = structuredClone(defaultFormValues)
    }

    return {tasks, getTasks, pushTasks, formValues, resetForm, addTask, tasksFetchedInitially, removeTaskById}
})

const defaultFormValues = {
    title: "",
    content: "",
    priority: "normal"
}

export {useMiliusStore}