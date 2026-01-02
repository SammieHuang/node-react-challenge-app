import { API_URL } from '../../constants/env';
import { Battle } from '../../models/interfaces/battle.interface';

interface BattleParams {
  monsterAId: string;
  monsterBId: string;
}

const createBattle = async ({ monsterAId, monsterBId }: BattleParams): Promise<Battle> => {
  const response = await fetch(`${API_URL}/battle`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ monsterAId, monsterBId }),
  });
  if (!response.ok) throw new Error(`Battle failed: ${response.status}`);
  return await response.json()
};

export const BattleService = {
  createBattle,
};
