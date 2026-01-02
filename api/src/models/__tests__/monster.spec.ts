import { Monster } from '..';
import { Battle } from '../battle.model';

describe('MonsterModel', () => {
  test('should map the properties correctly', async () => {
    const monster = await Monster.query().insert({
      name: 'Random Monster',
      attack: 10,
      defense: 10,
      speed: 10,
      hp: 10,
      imageUrl: 'url',
    });

    expect(monster.name).toBe('Random Monster');
    expect(monster.attack).toBe(10);
    expect(monster.defense).toBe(10);
    expect(monster.speed).toBe(10);
    expect(monster.hp).toBe(10);
  });

  test('should have relation mapping', () => {
    expect(Monster.relationMappings).toHaveProperty('battles');
  });

  test('should load battles relation', async () => {
    const monster = await Monster.query().insert({
      name: 'Test Monster',
      attack: 10,
      defense: 10,
      speed: 10,
      hp: 10,
      imageUrl: 'url',
    });

    await Battle.query().insert({
      monsterA: monster.id,
      monsterB: monster.id,
      winner: monster.id,
    });

    const monsterWithBattles = await Monster.query()
      .findById(monster.id)
      .withGraphFetched('battles');

    expect(monsterWithBattles?.battles).toBeDefined();
    expect(monsterWithBattles?.battles?.length).toBeGreaterThan(0);
  });
});
