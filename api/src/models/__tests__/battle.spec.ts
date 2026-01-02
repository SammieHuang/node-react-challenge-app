import { Battle } from '..';
import { Monster } from '../monster.model';
import factories from '../../factories';

describe('Battle Model', () => {
  test('should have relation mapping', () => {
    expect(Battle.relationMappings).toHaveProperty('monsterARelation');
    expect(Battle.relationMappings).toHaveProperty('monsterBRelation');
    expect(Battle.relationMappings).toHaveProperty('winnerRelation');
  });

  test('should load monsterA relation', async () => {
    const monster = factories.monster.build();
    const insertedMonster = await Monster.query().insert(monster);

    const battle = await Battle.query().insert({
      monsterA: insertedMonster.id,
      monsterB: insertedMonster.id,
      winner: insertedMonster.id,
    });

    const battleWithMonsterA = await Battle.query()
      .findById(battle.id)
      .withGraphFetched('monsterARelation');

    expect(battleWithMonsterA?.monsterA).toBeDefined();
    expect(battleWithMonsterA?.monsterA).toBe(insertedMonster.id);
  });

  test('should load monsterB relation', async () => {
    const monster = factories.monster.build();
    const insertedMonster = await Monster.query().insert(monster);

    const battle = await Battle.query().insert({
      monsterA: insertedMonster.id,
      monsterB: insertedMonster.id,
      winner: insertedMonster.id,
    });

    const battleWithMonsterB = await Battle.query()
      .findById(battle.id)
      .withGraphFetched('monsterBRelation');

    expect(battleWithMonsterB?.monsterB).toBeDefined();
    expect(battleWithMonsterB?.monsterB).toBe(insertedMonster.id);
  });

  test('should load winner relation', async () => {
    const monster = factories.monster.build();
    const insertedMonster = await Monster.query().insert(monster);

    const battle = await Battle.query().insert({
      monsterA: insertedMonster.id,
      monsterB: insertedMonster.id,
      winner: insertedMonster.id,
    });

    const battleWithWinner = await Battle.query()
      .findById(battle.id)
      .withGraphFetched('winnerRelation');

    expect(battleWithWinner?.winner).toBeDefined();
    expect(battleWithWinner?.winner).toBe(insertedMonster.id);
  });
});
