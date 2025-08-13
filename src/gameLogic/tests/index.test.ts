import { describe, it, expect } from 'vitest';
import { checkWinner, minimax, getBestMove } from '../index';

type Player = 'X' | 'O';
type Cell = Player | null;

describe('checkWinner', () => {
    it('should detect a win for X on the top row', () => {
        const board: Cell[] = ['X', 'X', 'X', null, null, null, null, null, null];
        expect(checkWinner(board, 'X')).toBe(true);
    });

    it('should return false when there is no winner', () => {
        const board: Cell[] = ['X', 'O', 'X', 'O', 'X', 'O', 'O', 'X', null];
        expect(checkWinner(board, 'X')).toBe(false);
    });
});

describe('minimax', () => {
    it('should return a positive score when the board is winning for X', () => {
        const board: Cell[] = ['X', 'X', 'X', null, null, null, null, null, null];
        const score = minimax(board, 0, true, 'X');
        expect(score).toBeGreaterThan(0);
    });

    it('should return 0 for a draw', () => {
        const board: Cell[] = ['X', 'O', 'X', 'X', 'O', 'O', 'O', 'X', 'X'];
        const score = minimax(board, 0, true, 'X');
        expect(score).toBe(0);
    });
});

describe('getBestMove', () => {
    it('should return the winning move for O', () => {
        // O can win on the top row by placing in index 2.
        const board: Cell[] = ['O', 'O', null, 'X', 'X', null, null, null, null];
        const bestMove = getBestMove(board, 'O');
        expect(bestMove).toBe(2);
    });

    it('should return -1 when the board is full', () => {
        const board: Cell[] = ['X', 'O', 'X', 'O', 'X', 'O', 'O', 'X', 'X'];
        const bestMove = getBestMove(board, 'O');
        expect(bestMove).toBe(-1);
    });
});
