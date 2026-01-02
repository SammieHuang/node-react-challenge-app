import { createReducer } from '@reduxjs/toolkit';
import { Battle } from '../../models/interfaces/battle.interface';
import { startBattle, resetBattle } from './battle.action';

interface BattleState {
  battleResult: Battle | null;
}

const initialState: BattleState = {
  battleResult: null,
};

export const battleReducer = createReducer(initialState, (builder) => {
  builder.addCase(startBattle.pending, (state) => ({
    ...state,
    battleResult: null,
  }));

  builder.addCase(startBattle.rejected, (state) => ({
    ...state,
    battleResult: null,
  }));

  builder.addCase(startBattle.fulfilled, (state, action) => ({
    ...state,
    battleResult: action.payload,
  }));

  builder.addCase(resetBattle, (state) => ({
    ...state,
    battleResult: null,
  }));
});
