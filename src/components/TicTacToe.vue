<template>
    <div class="container">
        <TicTacToeMenu v-if="screen === 'menu'" @start-game="handleStartGame" />
        <TicTacToeGame v-else @back-to-menu="handleBackToMenu" :mode="mode" />
    </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue';

import TicTacToeMenu from './TicTacToeMenu.vue';
import TicTacToeGame from './TicTacToeGame.vue';

const screen = ref<'menu' | 'game'>('menu');
const mode = ref<'human' | 'computer'>('human');

function handleStartGame(selectedMode: 'human' | 'computer') {
    mode.value = selectedMode;
    screen.value = 'game';
}

function handleBackToMenu() {
    screen.value = 'menu';
}
</script>

<style scoped>
.container {
    max-width: 450px;
    margin: 80px auto;
    padding: 24px;
    background: #fff;
    border-radius: 16px;
    box-shadow: 0 12px 24px rgba(0,0,0,0.1);
    text-align: center;
}
</style>
