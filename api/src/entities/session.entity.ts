import {Column, Entity, PrimaryGeneratedColumn,} from 'typeorm';

@Entity({name: 'sessions'})
export class SessionEntity {
    @PrimaryGeneratedColumn({type: 'bigint'})
    id?: number;

    @Column({type: 'varchar', length: 255})
    title: string;

    @Column({type: 'integer', nullable: false})
    timeslot?: number;

    @Column({type: 'integer', nullable: false})
    available?: number;

    @Column({name: 'location', type: 'varchar', length: 255, nullable: true})
    location?: string;
}

