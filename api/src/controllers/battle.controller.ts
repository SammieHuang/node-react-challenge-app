import { Request, Response } from 'express';
import { StatusCodes } from 'http-status-codes';
import { Battle } from '../models';
import { Monster } from '../models';
import { findWinner } from './util';

const list = async (req: Request, res: Response): Promise<Response> => {
  const battles = await Battle.query();
  return res.status(StatusCodes.OK).json(battles);
};

const battle = async (req: Request, res: Response): Promise<Response> => {
  try {
    //get ids from body
    const { monsterAId, monsterBId } = req.body;
    if (!monsterAId || !monsterBId) {
      return res
        .status(StatusCodes.BAD_REQUEST)
        .json({ error: 'Missing Monster IDs' });
    }
    //fetch by ids
    const [monsterA, monsterB] = await Promise.all([
      Monster.query().findById(monsterAId),
      Monster.query().findById(monsterBId),
    ]);
    if (!monsterA || !monsterB) {
      return res
        .status(StatusCodes.NOT_FOUND)
        .json({ error: 'Monster Not Found' });
    }
    //find winner
    const winner = findWinner(monsterA, monsterB);

    const battleRes = await Battle.query().insert({
      winner: winner.id,
      monsterA: monsterA.id,
      monsterB: monsterB.id,
    });
    return res.status(StatusCodes.CREATED).json(battleRes);
  } catch (error) {
    console.error('Battle Error', error);
    return res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ error: 'Internal Server Error' });
  }
};

export const BattleController = {
  list,
  battle,
};
