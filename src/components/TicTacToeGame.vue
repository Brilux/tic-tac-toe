<template>
    <div class="game">
        <h1>Tic Tac Toe</h1>
        <div class="board">
            <TicTacToeCell
                v-for="(cell, index) in board"
                :key="index"
                :cellValue="cell"
                :disabled="isCellDisabled(cell)"
                @cell-click="makeMove(index)"
            />
        </div>
        <div class="result">{{ result }}</div>
        <button @click="resetGame">Reset Game</button>
        <button @click="backToMenu">Back to Menu</button>
    </div>
</template>

<script lang="ts" setup>
import { ref, reactive } from 'vue';

import TicTacToeCell from './TicTacToeCell.vue';

import { checkWinner, getBestMove } from '../gameLogic';

type Player = 'X' | 'O';
type Cell = Player | null;

const props = defineProps<{ mode: 'human' | 'computer' }>();
const emit = defineEmits<{ (e: 'back-to-menu'): void }>();

const board = reactive<Cell[]>(Array(9).fill(null));
const currentPlayer = ref<Player>('X');
const result = ref<string>('');
const moveCount = ref<number>(0);
const isComputerPlaying = ref<boolean>(false);

const isCellDisabled = (cell: Cell) => {
    return Boolean(cell) || Boolean(result.value) || isComputerPlaying.value;
};

function resetBoard(): void {
    board.fill(null);
    currentPlayer.value = 'X';
    result.value = '';
    moveCount.value = 0;
}

function resetGame(): void {
    resetBoard();
}

function backToMenu(): void {
    emit('back-to-menu');
}

function makeMove(index: number, isComputer = false): void {
    if (board[index] || result.value || (!isComputer && isComputerPlaying.value)) return;

    board[index] = currentPlayer.value;
    moveCount.value++;

    if (checkWinner(board, currentPlayer.value)) {
        result.value = currentPlayer.value + ' wins!';
        return;
    }
    if (moveCount.value === 9) {
        result.value = 'Draw!';
        return;
    }
    currentPlayer.value = currentPlayer.value === 'X' ? 'O' : 'X';

    if (props.mode === 'computer' && currentPlayer.value === 'O' && !result.value) {
        isComputerPlaying.value = true;
        setTimeout(() => {
            const bestMove = getBestMove([...board], 'O');
            if (bestMove !== -1) makeMove(bestMove, true);
            isComputerPlaying.value = false;
        }, 300);
    }
}

</script>

<style scoped>
.board {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 8px;
    margin: 20px 0;
}

.result {
    margin-top: 20px;
    font-size: 1.2rem;
    font-weight: bold;
    color: #333;
    min-height: 40px;
}

button {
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

button:hover {
    background-color: #0056b3;
}
</style>
