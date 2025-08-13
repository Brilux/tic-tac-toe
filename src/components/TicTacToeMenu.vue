<template>
    <div class="menu">
        <h1 class="menu-heading">Tic Tac Toe</h1>
        <p class="menu-text">Select Game Mode:</p>
        <button @click="startGame('human')">Player vs Player</button>
        <button @click="startGame('computer')">Player vs Computer</button>
    </div>
</template>

<script lang="ts" setup>
const emit = defineEmits<{ (e: 'start-game', mode: 'human' | 'computer'): void }>();

function startGame(mode: 'human' | 'computer') {
    emit('start-game', mode);
}
</script>

<style scoped>
.menu-heading {
    margin-bottom: 0.5rem;
    font-size: 2rem;
    color: #333;
    text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.2);
}

.menu-text {
    margin-bottom: 1rem;
    color: #555;
}

.menu button {
    background-color: #007bff;
    color: #fff;
    border: none;
    border-radius: 6px;
    padding: 10px 20px;
    margin: 10px;
    font-size: 16px;
    cursor: pointer;
    transition: background 0.2s ease-in-out;
}

.menu button:hover {
    background-color: #0056b3;
}
</style>
