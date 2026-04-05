<script setup lang="ts">

import {deleteTask, type Task as TaskType} from "@/services/api.ts";
import {useMiliusStore} from "@/stores/milius.ts";
import {useRouter} from "vue-router";

const router = useRouter()

  defineProps<{
    task: TaskType,
  }>()

  const del = (id: String) => {
    if (window.confirm("Really delete task?")) {
      deleteTask(id)
      const store = useMiliusStore();
      store.removeTaskById(id)
    }
  }

  const navigateToEdit = async (id: String) => {
    await router.push({name: "edit", params: {id: id}})
  }


</script>

<template>
  <div :class="{ note: true, titleOnly: task.content == '', lower: task.priority == 'lower', higher: task.priority == 'higher' }">
    <h3>{{ task.title }}</h3>
    <p v-if="task.content">
      {{ task.content }}
    </p>
    <div class="actions">
      <button @click="del(task.id)" class="danger">Delete</button>
      <button @click="navigateToEdit(task.id)">Change</button>
    </div>
  </div>
</template>

<style scoped>
  .note {
    width: 15rem;
    height: 15rem;
    border: 4px solid black;
    box-shadow: 4px 4px 0 black;
    background-color: #ede82a;

    display: grid;
    grid-template-rows: auto auto 32px;

    &.titleOnly {
      & h3 {
        grid-row: 1/3;
        align-self: center;
        text-align: center;
      }
    }

    & h3 {
      margin: 5px 5px;
    }

    & p {
      margin: 5px;
      text-align: center;
    }

    & .actions {
      text-align: right;

      & button {
        margin-left: 3px;
        margin-right: 3px;
      }
    }

    &.lower {
      background-color: #dfd9d9;
    }
    &.higher {
      background-color: #e18441;
    }
  }
</style>