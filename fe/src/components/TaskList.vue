<script setup lang="ts">
  import {useMiliusStore} from "@/stores/milius.ts";
  import {fetchAll} from "@/services/api.ts";
  import Note from "@/components/Note.vue";

  const store = useMiliusStore();
  if (store.tasksFetchedInitially == false) {
    let tasks = await fetchAll();
    store.pushTasks(tasks);
    store.tasksFetchedInitially = true
  }

</script>

<template>
<div class="taskList">
  <Note v-for="t in store.tasks" :task="t" :key="t.id" />
</div>
</template>

<style scoped>
  .taskList {
    display: flex;
    flex-wrap: wrap;
    gap: 20px;
  }
</style>