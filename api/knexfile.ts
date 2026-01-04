import * as path from 'path';
import objection from 'objection';
import * as dotenv from 'dotenv';

dotenv.config();

const defaultKnexConfig = {
  client: 'sqlite3',
  migrations: {
    tableName: 'knex_migrations',
    directory: path.resolve('knex/migrations'),
  },
  seeds: {
    directory: path.resolve('knex/seeds'),
  },
  ...objection.knexSnakeCaseMappers(),
  useNullAsDefault: true,
};

export default {
  development: {
    ...defaultKnexConfig,
    connection: { filename: process.env.DB_FILENAME || 'db.sqlite3' },
  },
  test: {
    ...defaultKnexConfig,
    connection: { filename: process.env.DB_TEST_FILENAME || 'db.test.sqlite3' },
  },
};
