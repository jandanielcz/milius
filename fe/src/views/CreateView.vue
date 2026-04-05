<script setup lang="ts">
import {useMiliusStore} from "@/stores/milius.ts";
import {add, type Task} from "@/services/api.ts";
import {useRouter} from "vue-router";
import {onMounted, useTemplateRef} from "vue";

const store = useMiliusStore();
const router = useRouter();
const titleInput = useTemplateRef("title-input")

const submit = async () => {

  let newTask = await add(store.formValues as Task)
  if (newTask) {
    store.addTask(newTask)
  }
  store.resetForm()
  await router.push({name: "home"})

}

const reset = async () => {
  store.resetForm();
  await router.push({name: "home"})
}

onMounted(() => {
  titleInput.value?.focus()
})

const titleValid = () => {
  return store.formValues.title.length >= 6
}

</script>


<template>
  <div class="create">
    <h1>Add task</h1>
    <form action="">
      <div class="row">
        <label for="title">Title<span>*</span>:</label>
        <input type="text" id="title" v-model="store.formValues.title" ref="title-input">
        <p class="error" v-if="!titleValid()">Longer title is required.</p>
      </div>
      <div class="row">
        <label for="content">Content:</label>
        <textarea id="content" v-model="store.formValues.content"></textarea>
      </div>
      <div class="row radios">
        <label>
          <input type="radio" name="priority" value="lower" v-model="store.formValues.priority"> Lower prio
        </label>
        <label>
          <input type="radio" name="priority" value="normal" v-model="store.formValues.priority"> Normal
        </label>
        <label>
          <input type="radio" name="priority" value="higher" v-model="store.formValues.priority"> Higher prio
        </label>
      </div>
      <div class="row actions">
        <input type="reset" value="Reset and back" @click.prevent="reset()">
        <input type="submit" value="Add task" @click.prevent="submit()" :disabled="!titleValid()">
      </div>
    </form>
  </div>
</template>

<style scoped>

form {
  max-width: 30rem;
}

.row {
  margin-bottom: 20px;
  display: grid;
  grid-template-rows: auto auto;
  gap: 10px;

  &.radios {
    grid-template-columns: 1fr 1fr 1fr;
  }

  &.actions {
    grid-template-columns: 1fr 1fr;
  }
}

input[type="text"] {
  padding: 4px 8px;
  border: 4px solid black;
  font-size: 18pt;
  font-weight: bold;
}

textarea {
  padding: 4px 8px;
  border: 4px solid black;
  min-height: 25vh;
}

input[type="reset"],
input[type="submit"] {
  padding: 4px 8px;
  border: 4px solid black;
  text-transform: uppercase;
}

input[type="submit"] {
  background-color: var(--accent);
}

p.error {
  color: var(--accent);
  font-size: 90%;
  margin: 0;
}

label span {
  font-size: 150%;
  font-weight: bold;
  color: var(--accent);
}

</style>