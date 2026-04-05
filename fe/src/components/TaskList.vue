<script setup lang="ts">
  import {useMiliusStore} from "@/stores/milius.ts";
  import {fetchAll} from "@/services/api.ts";
  import Note from "@/components/Note.vue";
  import {RouterLink} from "vue-router";

  const store = useMiliusStore();
  if (store.tasksFetchedInitially == false) {
    let tasks = await fetchAll();
    store.pushTasks(tasks);
    store.tasksFetchedInitially = true
  }

</script>

<template>
<div :class="{taskList: true, empty: store.getTasks().length == 0}">
  <Note v-for="t in store.getTasks()" :task="t" :key="t.id" />
  <p v-if="store.getTasks().length == 0">
    So empty! <RouterLink to="/create" class="createTaskButton">Add task?</RouterLink>
  </p>
</div>
</template>

<style scoped>
  .taskList {
    display: flex;
    flex-wrap: wrap;
    gap: 20px;

    &.empty {
      justify-content: center;
      align-items: center;
      min-height: 100vh;

      & p {
        font-size: 200%;

        & a {
          background-color: var(--accent);
          color: black;
          padding: 0 .7em;
        }
      }
    }
  }
</style>