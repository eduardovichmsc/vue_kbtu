<template>
  <div class="min-h-screen bg-white flex flex-col my-10">
    <main class="flex-1 p-6 max-w-4xl mx-auto w-full">
      <div class="flex mb-4">
        <TaskFilters @add="openAdd" />
      </div>

      <div class="bg-white border border-gray-200 rounded p-4">
        <TaskList @edit="openEdit" />
      </div>
    </main>

    <a-modal
      :open="modalVisible"
      :title="editingTask ? 'Edit Task' : 'New Task'"
      :footer="null"
      destroy-on-close
      @cancel="closeModal"
    >
      <TaskForm :edit-task="editingTask" @close="closeModal" />
    </a-modal>
  </div>
</template>

<script setup>
import { ref } from "vue";
import TaskFilters from "../components/TaskFilters.vue";
import TaskList from "../components/TaskList.vue";
import TaskForm from "../components/TaskForm.vue";

const modalVisible = ref(false);
const editingTask = ref(null);

function openAdd() {
  editingTask.value = null;
  modalVisible.value = true;
}

function openEdit(task) {
  editingTask.value = task;
  modalVisible.value = true;
}

function closeModal() {
  modalVisible.value = false;
  editingTask.value = null;
}
</script>
