import { Model } from 'objection';
import knex from './db/knex';

Model.knex(knex);

import app from './app';
import { config } from './config';

app.listen(config.port, () => {
  console.log(`App is running on port ${config.port}`);
});
