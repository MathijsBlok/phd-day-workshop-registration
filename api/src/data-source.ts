import 'reflect-metadata';
import { DataSource } from 'typeorm';
import { SessionEntity } from './entities/session.entity';
import { RegistrationEntity } from './entities/registration.entity';

export const AppDataSource = new DataSource({
    type: 'postgres',
    entities: [
        SessionEntity,
        RegistrationEntity
    ],
    migrations: [],
    host: process.env.POSTGRES_DB_HOST,
    port: Number(process.env.POSTGRES_DB_PORT),
    username: process.env.POSTGRES_DB_USER,
    password: process.env.POSTGRES_DB_PASSWORD,
    database: process.env.POSTGRES_DB_NAME,
});
