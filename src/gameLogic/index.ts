export type Player = 'X' | 'O';
export type Cell = Player | null;

export function checkWinner(bd: Cell[], player: Player): boolean {
    const lines = [
        [0, 1, 2], [3, 4, 5], [6, 7, 8],
        [0, 3, 6], [1, 4, 7], [2, 5, 8],
        [0, 4, 8], [2, 4, 6]
    ];
    return lines.some(line => line.every(index => bd[index] === player));
}

export function minimax(bd: Cell[], depth: number, isMaximizing: boolean, player: Player): number {
    const opponent: Player = player === 'O' ? 'X' : 'O';
    if (checkWinner(bd, player)) return 10 - depth;
    if (checkWinner(bd, opponent)) return depth - 10;
    if (bd.every(cell => cell !== null)) return 0;

    return bd.reduce((bestScore, cell, index) => {
        if (!cell) {
            bd[index] = isMaximizing ? player : opponent;
            const score = minimax(bd, depth + 1, !isMaximizing, player);
            bd[index] = null;
            return Math[isMaximizing ? 'max' : 'min'](bestScore, score);
        }
        return bestScore;
    }, isMaximizing ? -Infinity : Infinity);
}

export function getBestMove(bd: Cell[], player: Player): number {
    return bd.reduce((acc, cell, index) => {
        if (!cell) {
            bd[index] = player;
            const score = minimax(bd, 0, false, player);
            bd[index] = null;
            if (score > acc.bestScore) {
                return { bestScore: score, move: index };
            }
        }
        return acc;
    }, { bestScore: -Infinity, move: -1 }).move;
}
