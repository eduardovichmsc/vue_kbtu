<template>
  <div class="flex flex-wrap gap-2">
    <a-input-search
      v-model:value="searchValue"
      placeholder="Search tasks..."
      class="w-60!"
      @search="store.setFilter('search', searchValue)"
      @change="store.setFilter('search', searchValue)"
      allowClear
    />

    <a-select
      :value="store.filter.status"
      :options="statusOptions"
      class="w-40!"
      @change="(val) => store.setFilter('status', val)"
    />

    <a-select
      :value="store.filter.priority"
      :options="priorityOptions"
      class="w-40!"
      @change="(val) => store.setFilter('priority', val)"
    />

    <a-button @click="onClear">Clear Filters</a-button>

    <a-button @click="$emit('add')">Add Task</a-button>
  </div>
</template>

<script setup>
import { ref, watch } from "vue";
import { useTasksStore } from "../stores/tasks";
import { useTaskFilters } from "../composables/useTaskFilters";

defineEmits(["add"]);

const store = useTasksStore();
const { statusOptions, priorityOptions } = useTaskFilters();

const searchValue = ref(store.filter.search);

watch(
  () => store.filter.search,
  (val) => {
    searchValue.value = val;
  },
);

function onClear() {
  searchValue.value = "";
  store.clearFilters();
}
</script>
