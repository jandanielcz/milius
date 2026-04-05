<script setup lang="ts">
import {useMiliusStore} from "@/stores/milius.ts";
import {add, type Task} from "@/services/api.ts";
import {useRouter} from "vue-router";
import TaskForm from "@/components/TaskForm.vue";

const store = useMiliusStore();
const router = useRouter();

store.resetForm()

const submit = async () => {

  let newTask = await add(store.formValues as Task)
  if (newTask) {
    store.addTask(newTask)
  }
  store.resetForm()
  await router.push({name: "home"})

}

</script>


<template>
  <div class="create">
    <h1>Add task</h1>
    <TaskForm :submit-function="submit" submit-text="Add task" v-model="store.formValues" />
  </div>
</template>

<style scoped>

</style>