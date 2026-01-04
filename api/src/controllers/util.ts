import { Monster } from '../models';

export const findWinner = (monsterA: Monster, monsterB: Monster): Monster => {
  const orderAttackers = (
    monsterA: Monster,
    monsterB: Monster
  ): [Monster, Monster] => {
    if (monsterA.speed === monsterB.speed) {
      if (monsterA.attack > monsterB.attack) {
        return [monsterA, monsterB];
      }
      return [monsterB, monsterA];
    } else {
      if (monsterA.speed > monsterB.speed) {
        return [monsterA, monsterB];
      } else {
        return [monsterB, monsterA];
      }
    }
  };

  const [first, second] = orderAttackers(monsterA, monsterB);
  let hpA = first.hp;
  let hpB = second.hp;

  while (hpA > 0 && hpB > 0) {
    let damage = first.attack - second.defense;
    if (damage <= 0) {
      damage = 1;
    }
    hpB -= damage;
    if (hpB <= 0) {
      return first;
    }

    damage = second.attack - first.defense;
    if (damage <= 0) {
      damage = 1;
    }
    hpA -= damage;
    if (hpA <= 0) {
      return second;
    }
  }
  return hpA > 0 ? first : second;
};
