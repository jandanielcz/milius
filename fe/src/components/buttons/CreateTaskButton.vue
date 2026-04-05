<script setup lang="ts">

import {RouterLink} from "vue-router";
</script>

<template>
  <RouterLink to="/create" class="createTaskButton">Add</RouterLink>
</template>

<style scoped>
  .createTaskButton {
    box-sizing: border-box;
    display: inline-block;
    width: 64px; height: 64px;
    border: 4px solid black;
    text-transform: uppercase;
    text-align: center;
    color: black;
    line-height: 64px;
    background-color: var(--accent);


    &:hover {

    }
  }
</style>