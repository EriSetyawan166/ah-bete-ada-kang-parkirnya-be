import { Migration } from '@mikro-orm/migrations';

export class Migration20251017160554_addUser extends Migration {

  override async up(): Promise<void> {
    this.addSql(`create table \`user\` (\`uuid\` varchar(255) not null, \`created_at\` datetime not null, \`updated_at\` datetime not null, \`google_id\` varchar(255) not null, \`email\` varchar(255) not null, \`name\` varchar(255) null, \`picture\` varchar(255) null, primary key (\`uuid\`)) default character set utf8mb4 engine = InnoDB;`);
  }

}
