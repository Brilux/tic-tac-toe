<template>
    <div class="cell" :class="{ disabled: disabled }" @click="handleClick">
        {{ cellValue }}
    </div>
</template>

<script lang="ts" setup>
const props = defineProps<{
    cellValue: string | null,
    disabled: boolean
}>();

const emit = defineEmits<{ (e: 'cell-click'): void }>();

function handleClick() {
    if (!props.disabled) {
        emit('cell-click');
    }
}
</script>

<style scoped>
.cell {
    width: 100px;
    height: 100px;
    background-color: #f9f9f9;
    border-radius: 8px;
    display: flex;
    justify-content: center;
    align-items: center;
    font-size: 2rem;
    cursor: pointer;
    transition: background 0.2s ease-in-out;
}
.cell:hover {
    background-color: #efefef;
}
.cell.disabled {
    cursor: not-allowed;
    color: #aaa;
}
</style>
