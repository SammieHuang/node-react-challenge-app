import { Id, RelationMappings } from 'objection';
import Base from './base';
import type { Battle } from './battle.model';
import { Model } from 'objection';

export class Monster extends Base {
  id!: Id;
  name!: string;
  attack!: number;
  defense!: number;
  hp!: number;
  speed!: number;
  imageUrl!: string;
  battles?: Battle[];

  static tableName = 'monster';

  static get relationMappings(): RelationMappings {
    return {
      battles: {
        relation: Model.HasManyRelation,
        // eslint-disable-next-line @typescript-eslint/no-var-requires
        modelClass: () => require('./battle.model').Battle,
        join: {
          from: 'monster.id',
          to: 'battle.monsterA',
        },
      },
    };
  }
}
