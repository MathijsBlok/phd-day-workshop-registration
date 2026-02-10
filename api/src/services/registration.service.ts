import {AppDataSource} from '../data-source';
import {RegistrationEntity} from '../entities/registration.entity';

export class RegistrationService {

    private static repo = AppDataSource.getRepository(RegistrationEntity);

    static async save(registration: RegistrationEntity): Promise<RegistrationEntity> {
        return await this.repo.save(registration);
    }

    static async getAll(): Promise<RegistrationEntity[]> {
        return await this.repo.find();
    }

    static async countForSlotAndSession(slot: number, session: number): Promise<number> {
        return await this.repo.count({where: {[`slot${slot}`]: session}});
    }
}
