import {AppDataSource} from '../data-source';
import {SessionEntity} from '../entities/session.entity';
import {RegistrationEntity} from '../entities/registration.entity';
import {In} from 'typeorm';

export class SessionService {

    private static repo = AppDataSource.getRepository(SessionEntity);

    static async getAllWithRegistrations() {
        return AppDataSource
            .getRepository(SessionEntity)
            .createQueryBuilder('session')
            .leftJoin(RegistrationEntity, 'registration', `
                (registration.slot1 = session.id OR
                 registration.slot2 = session.id OR
                 registration.slot3 = session.id OR
                 registration.slot4 = session.id)
            `)
            .select([
                'session.id AS id',
                'session.title AS title',
                'session.timeslot AS timeslot',
                'session.available AS available',
                'COUNT(registration.id) AS registered'
            ])
            .groupBy('session.id')
            .addGroupBy('session.title')
            .addGroupBy('session.timeslot')
            .addGroupBy('session.available')
            .orderBy('session.available', 'DESC')
            .getRawMany();
    }

    static async findById(id: number): Promise<SessionEntity> {
        return await this.repo.findOneBy({id});
    }

    static async findByIds(ids: number[]) {
        return AppDataSource.getRepository(SessionEntity).findBy({ id: In(ids) });
    }
}
