import { Module } from '@nestjs/common';

import { DBModule } from './utils/db.js';
import AIModule from './modules/ai/ai.module.js';
import UsersModule from './modules/users/users.module.js';
import PoliciesModule from './modules/policies/policies.module.js';

@Module({
  // imports - собирает все отдельные модили нашего приложение
  imports: [DBModule, AIModule, UsersModule, PoliciesModule],
})
export class AppModule {}
