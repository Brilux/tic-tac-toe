import { mount } from '@vue/test-utils';
import { describe, it, expect } from 'vitest';
import TicTacToe from '../TicTacToe.vue';

describe('TicTacToe.vue', () => {
    it('renders TicTacToeMenu initially', () => {
        const wrapper = mount(TicTacToe, {
            global: {
                stubs: {
                    TicTacToeMenu: { template: '<div class="stub-menu">Menu</div>' },
                    TicTacToeGame: { template: '<div class="stub-game">Game</div>' },
                },
            },
        });

        expect(wrapper.find('.stub-menu').exists()).toBe(true);
        expect(wrapper.find('.stub-game').exists()).toBe(false);
    });

    it('switches to TicTacToeGame when "start-game" event is emitted', async () => {
        const wrapper = mount(TicTacToe, {
            global: {
                stubs: {
                    TicTacToeMenu: {
                        template:
                            '<button class="start-btn" @click="$emit(\'start-game\', \'computer\')">Start Game</button>',
                    },
                    TicTacToeGame: { template: '<div class="stub-game">Game</div>' },
                },
            },
        });

        // Find the button in the TicTacToeMenu stub and trigger a click.
        const startBtn = wrapper.find('.start-btn');
        expect(startBtn.exists()).toBe(true);
        await startBtn.trigger('click');

        expect(wrapper.find('.stub-game').exists()).toBe(true);
        expect(wrapper.find('.start-btn').exists()).toBe(false);
    });

    it('switches back to menu when "back-to-menu" event is emitted', async () => {
        const wrapper = mount(TicTacToe, {
            global: {
                stubs: {
                    TicTacToeMenu: {
                        template:
                            '<button class="start-btn" @click="$emit(\'start-game\', \'human\')">Start Game</button>',
                    },
                    TicTacToeGame: {
                        template:
                            '<button class="back-btn" @click="$emit(\'back-to-menu\')">Back</button>',
                    },
                },
            },
        });

        const startBtn = wrapper.find('.start-btn');
        await startBtn.trigger('click');

        const backBtn = wrapper.find('.back-btn');
        expect(backBtn.exists()).toBe(true);

        await backBtn.trigger('click');

        expect(wrapper.find('.start-btn').exists()).toBe(true);
        expect(wrapper.find('.back-btn').exists()).toBe(false);
    });
});
