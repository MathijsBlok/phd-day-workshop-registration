import {Column, CreateDateColumn, Entity, PrimaryGeneratedColumn} from 'typeorm';

@Entity('registrations')
export class RegistrationEntity {
    @PrimaryGeneratedColumn()
    id: number;

    @CreateDateColumn({type: 'timestamp'})
    created_at: Date;

    @Column({type: 'varchar', length: 255})
    email: string;

    @Column({type: 'varchar', length: 255})
    first_name: string;

    @Column({type: 'varchar', length: 255})
    last_name: string;

    @Column({type: 'varchar', length: 255, nullable: true})
    university?: string;

    @Column({type: 'varchar', length: 255, nullable: true})
    faculty?: string;

    @Column({type: 'bigint', nullable: false})
    slot1: number;

    @Column({type: 'bigint', nullable: false})
    slot2: number;

    @Column({type: 'bigint', nullable: false})
    slot3: number;

    @Column({type: 'bigint', nullable: false})
    slot4: number;

    @Column({type: 'integer', nullable: true})
    present_after?: number;

    @Column({name: 'is_vegan', type: 'boolean', default: false})
    isVegan: boolean;

    @Column({name: 'has_allergies', type: 'boolean', default: false})
    hasAllergies: boolean;

    @Column({name: 'confirmation_sent', type: 'boolean', default: false})
    confirmationSent: boolean;
}
