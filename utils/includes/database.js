import {DataSource, EntitySchema} from "typeorm";
import * as dotenv from "dotenv";

dotenv.config()

export const SessionEntity = new EntitySchema({
    name: "Session",
    tableName: "sessions",
    columns: {
        id: {
            type: "bigint",
            primary: true,
            generated: true,
        },
        title: {
            type: String,
            length: 255,
            nullable: false,
        },
        timeslot: {
            type: "int",
            nullable: false,
        },
        available: {
            type: "int",
            nullable: false,
        },
        location: {
            type: String,
            length: 255,
            nullable: true,
        },
    },
});

export const RegistrationEntity = new EntitySchema({
    name: "Registration",
    tableName: "registrations",
    columns: {
        id: {
            type: Number,
            primary: true,
            generated: true,
        },
        created_at: {
            type: "timestamp",
            createDate: true,
        },
        email: {
            type: String,
            length: 255,
        },
        first_name: {
            type: String,
            length: 255,
        },
        last_name: {
            type: String,
            length: 255,
        },
        university: {
            type: String,
            length: 255,
            nullable: true,
        },
        faculty: {
            type: String,
            length: 255,
            nullable: true,
        },
        slot1: {
            type: "bigint",
        },
        slot2: {
            type: "bigint",
        },
        slot3: {
            type: "bigint",
        },
        slot4: {
            type: "bigint",
        },
        present_after: {
            type: "int",
            nullable: true,
        },
        is_vegan: {
            type: "boolean",
            default: false,
            nullable: false,
        },
        has_allergies: {
            type: "boolean",
            default: false,
            nullable: false,
        },
        confirmation_sent: {
            type: "boolean",
            default: false,
            nullable: false,
        },
    },
});

export const AppDataSource = new DataSource({
    type: 'postgres',
    entities: [
        RegistrationEntity,
        SessionEntity
    ],
    migrations: [],
    host: process.env.POSTGRES_DB_HOST,
    port: Number(process.env.POSTGRES_DB_PORT),
    username: process.env.POSTGRES_DB_USER,
    password: process.env.POSTGRES_DB_PASSWORD,
    database: process.env.POSTGRES_DB_NAME,
})
