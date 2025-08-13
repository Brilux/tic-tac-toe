import { mount } from '@vue/test-utils';
import { describe, it, expect } from 'vitest';
import TicTacToeGame from '../TicTacToeGame.vue';

// A simple stub for TicTacToeCell
const TicTacToeCellStub = {
    template: '<div class="cell" @click="$emit(\'cell-click\')">{{ cellValue }}</div>',
    props: ['cellValue', 'disabled']
};

describe('TicTacToeGame.vue', () => {
    it('renders the game with 9 cells and title', () => {
        const wrapper = mount(TicTacToeGame, {
            props: { mode: 'human' },
            global: {
                stubs: { TicTacToeCell: TicTacToeCellStub }
            }
        });
        expect(wrapper.find('h1').text()).toBe('Tic Tac Toe');
        const cells = wrapper.findAll('.cell');
        expect(cells.length).toBe(9);
    });

    it('updates board on cell click and switches turn (human mode)', async () => {
        const wrapper = mount(TicTacToeGame, {
            props: { mode: 'human' },
            global: {
                stubs: { TicTacToeCell: TicTacToeCellStub }
            }
        });
        const cells = wrapper.findAll('.cell');

        await cells[0].trigger('click');
        expect(cells[0].text()).toBe('X');

        await cells[1].trigger('click');
        expect(cells[1].text()).toBe('O');
    });

    it('resets the game when reset button is clicked', async () => {
        const wrapper = mount(TicTacToeGame, {
            props: { mode: 'human' },
            global: {
                stubs: { TicTacToeCell: TicTacToeCellStub }
            }
        });
        const cells = wrapper.findAll('.cell');

        await cells[0].trigger('click');
        expect(cells[0].text()).toBe('X');

        const resetButton = wrapper.find('button');
        await resetButton.trigger('click');

        expect(cells[0].text()).toBe('');
    });

    it('emits "back-to-menu" event when "Back to Menu" button is clicked', async () => {
        const wrapper = mount(TicTacToeGame, {
            props: { mode: 'human' },
            global: {
                stubs: { TicTacToeCell: TicTacToeCellStub }
            }
        });

        const buttons = wrapper.findAll('button');
        expect(buttons.length).toBeGreaterThan(1);
        const backButton = buttons[1];
        await backButton.trigger('click');
        expect(wrapper.emitted()).toHaveProperty('back-to-menu');
    });
});
