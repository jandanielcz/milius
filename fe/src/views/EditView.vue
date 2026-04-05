<script setup lang="ts">
import {useMiliusStore} from "@/stores/milius.ts";
import {update, type Task} from "@/services/api.ts";
import {useRoute, useRouter} from "vue-router";
import TaskForm from "@/components/TaskForm.vue";

const store = useMiliusStore();
const router = useRouter();
const route = useRoute()

const taskToEdit = store.getTaskById(route.params.id)
store.formValues = taskToEdit

const submit = async () => {

  let updatedTask = await update(store.formValues as Task)
  if (updatedTask) {
    store.updateTask(updatedTask)
  }
  store.resetForm()
  await router.push({name: "home"})

}

</script>


<template>
  <div class="create">
    <h1>Change task</h1>
    <TaskForm :submit-function="submit" submit-text="Change task" v-model="store.formValues" />
  </div>
</template>

<style scoped>

</style>