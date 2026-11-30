<template>
  <div class="py-3 border-b border-gray-100">
    <a-row align="middle" :gutter="16">
      <a-col :flex="1">
        <div class="flex items-center gap-2 flex-wrap">
          <span class="font-medium">{{ task.title }}</span>
          <a-tag :color="priorityColor">{{ task.priority }}</a-tag>
          <a-tag :color="statusColor">{{ statusLabel }}</a-tag>
        </div>
        <div v-if="task.description" class="mt-0.5 text-[13px] text-gray-500">
          {{ task.description }}
        </div>
      </a-col>

      <a-col>
        <a-space>
          <a-tooltip :title="toggleLabel">
            <a-button size="small" @click="handleToggleStatus(task.id)">
              <template #icon>
                <caret-right-outlined v-if="task.status === 'pending'" />
                <check-outlined v-else-if="task.status === 'in-progress'" />
                <undo-outlined v-else />
              </template>
            </a-button>
          </a-tooltip>

          <a-tooltip title="Edit">
            <a-button size="small" @click="$emit('edit', task)">
              <template #icon><edit-outlined /></template>
            </a-button>
          </a-tooltip>

          <a-popconfirm
            title="Delete this task?"
            ok-text="Yes"
            cancel-text="No"
            @confirm="handleDeleteTask(task.id)"
          >
            <a-tooltip title="Delete">
              <a-button size="small" danger>
                <template #icon><delete-outlined /></template>
              </a-button>
            </a-tooltip>
          </a-popconfirm>
        </a-space>
      </a-col>
    </a-row>
  </div>
</template>

<script setup>
import { computed } from "vue";
import {
  CheckOutlined,
  CaretRightOutlined,
  UndoOutlined,
  EditOutlined,
  DeleteOutlined,
} from "@ant-design/icons-vue";
import { useTaskActions } from "../composables/useTaskActions";

const props = defineProps({
  task: {
    type: Object,
    required: true,
  },
});

defineEmits(["edit"]);

const { handleToggleStatus, handleDeleteTask } = useTaskActions();

const priorityColor = computed(
  () =>
    ({
      low: "default",
      medium: "blue",
      high: "red",
    })[props.task.priority],
);

const statusColor = computed(
  () =>
    ({
      pending: "default",
      "in-progress": "processing",
      completed: "success",
    })[props.task.status],
);

const statusLabel = computed(
  () =>
    ({
      pending: "Pending",
      "in-progress": "In Progress",
      completed: "Completed",
    })[props.task.status],
);

const toggleLabel = computed(
  () =>
    ({
      pending: "Start task",
      "in-progress": "Mark as done",
      completed: "Reset to pending",
    })[props.task.status],
);
</script>
