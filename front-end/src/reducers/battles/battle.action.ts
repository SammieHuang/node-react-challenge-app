import { createAction, createAsyncThunk } from '@reduxjs/toolkit';
import { Battle } from '../../models/interfaces/battle.interface';
import { BattleService } from './battle.service';

export const startBattle = createAsyncThunk<Battle,{monsterAId:string, monsterBId:string} >(
    'battle/startBattle', 
    async({monsterAId, monsterBId})=>BattleService.createBattle({monsterAId,monsterBId})
)
export const resetBattle = createAction('battle/resetBattle');