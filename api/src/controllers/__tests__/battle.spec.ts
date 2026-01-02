import app from '../../app';
import request from 'supertest';
import { StatusCodes } from 'http-status-codes';
import factories from '../../factories';
import { Monster } from '../../models';

const server = app.listen();

describe('BattleController', () => {
  describe('List', () => {
    test('should list all battles', async () => {
      const response = await request(server).get('/battle');
      expect(response.status).toBe(StatusCodes.OK);
      expect(response.body.length).toBeGreaterThanOrEqual(0);
    });
  });

  describe('Battle', () => {
    test('should fail when trying a battle of monsters with an undefined monster', async () => {
      // @TODO
      const response = await request(server).post('/battle').send({});
      expect(response.status).toBe(StatusCodes.BAD_REQUEST);
    });

    test('should fail when trying a battle of monsters with an inexistent monster', async () => {
      // @TODO
      const response = await request(server)
        .post('/battle')
        .send({ monsterAId: 999, monsterBId: 9999 });
      expect(response.status).toBe(StatusCodes.NOT_FOUND);
    });

    test('should insert a battle of monsters successfully with monster 1 winning', async () => {
      // @TODO
      const monster1 = factories.monster.build({
        attack: 80,
        defense: 30,
        hp: 100,
        speed: 90,
      });
      const monster2 = factories.monster.build({
        attack: 30,
        defense: 20,
        hp: 20,
        speed: 50,
      });
      const insertMonster1 = await Monster.query().insert(monster1);
      const insertMonster2 = await Monster.query().insert(monster2);

      const response = await request(server).post('/battle').send({
        monsterAId: insertMonster1.id,
        monsterBId: insertMonster2.id,
      });
      expect(response.status).toBe(StatusCodes.CREATED);
      expect(response.body.winner).toBe(insertMonster1.id);
    });

    test('should insert a battle of monsters successfully with monster 2 winning', async () => {
      // @TODO
      const monster1 = factories.monster.build({
        attack: 30,
        defense: 20,
        hp: 20,
        speed: 50,
      });
      const monster2 = factories.monster.build({
        attack: 80,
        defense: 30,
        hp: 100,
        speed: 90,
      });
      const insertMonster1 = await Monster.query().insert(monster1);
      const insertMonster2 = await Monster.query().insert(monster2);
      const response = await request(server).post('/battle').send({
        monsterAId: insertMonster1.id,
        monsterBId: insertMonster2.id,
      });
      expect(response.status).toBe(StatusCodes.CREATED);
      expect(response.body.winner).toBe(insertMonster2.id);
    });
  });
});
