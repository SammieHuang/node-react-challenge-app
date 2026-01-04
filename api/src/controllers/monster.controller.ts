import { Request, Response } from 'express';
import { StatusCodes } from 'http-status-codes';
import { Monster } from '../models';

const list = async (req: Request, res: Response): Promise<Response> => {
  const monsters = await Monster.query();
  const monsterCounts = monsters.length;

  if (monsterCounts <= 6) return res.status(StatusCodes.OK).json(monsters);
  const randomIndices: number[] = [];
  while (randomIndices.length < 6) {
    const randomIndex = Math.floor(Math.random() * monsterCounts);
    if (!randomIndices.includes(randomIndex)) randomIndices.push(randomIndex);
  }
  const randomMonsters = randomIndices.map((index:number)=>monsters[index])
  return res.status(StatusCodes.OK).json(randomMonsters);
};

export const MonsterController = {
  list,
};
