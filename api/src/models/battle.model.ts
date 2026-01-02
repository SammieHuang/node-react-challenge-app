import { Id, RelationMappings } from 'objection';
import Base from './base';
import type { Monster } from './monster.model';
import { Model } from 'objection';

export class Battle extends Base {
  id!: Id;
  monsterA!: Monster | Id;
  monsterB!: Monster | Id;
  winner!: Monster | Id;

  static tableName = 'battle';

  static get relationMappings(): RelationMappings {
    return {
      monsterARelation: {
        relation: Model.BelongsToOneRelation,
        // eslint-disable-next-line @typescript-eslint/no-var-requires
        modelClass: () => require('./monster.model').Monster,
        join: {
          from: 'battle.monsterA',
          to: 'monster.id',
        },
      },
      monsterBRelation: {
        relation: Model.BelongsToOneRelation,
        // eslint-disable-next-line @typescript-eslint/no-var-requires
        modelClass: () => require('./monster.model').Monster,
        join: {
          from: 'battle.monsterB',
          to: 'monster.id',
        },
      },
      winnerRelation: {
        relation: Model.BelongsToOneRelation,
        // eslint-disable-next-line @typescript-eslint/no-var-requires
        modelClass: () => require('./monster.model').Monster,
        join: {
          from: 'battle.winner',
          to: 'monster.id',
        },
      },
    };
  }
}
