import { RootState } from '../../app/store';

export const selectBattleResult = (state: RootState) => state.battle.battleResult;