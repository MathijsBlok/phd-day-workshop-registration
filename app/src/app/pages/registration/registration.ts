import {Component, computed, inject, signal, WritableSignal} from '@angular/core';
import {HttpClient, httpResource} from '@angular/common/http';
import {SessionDto} from '../../dto/session.dto';
import {Router} from '@angular/router';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatInputModule} from '@angular/material/input';
import {email, form, min, required} from '@angular/forms/signals';
import {MatButton} from '@angular/material/button';
import {MatRadioChange, MatRadioModule} from '@angular/material/radio';
import {MatCardModule} from '@angular/material/card';
import {catchError, of} from 'rxjs';
import {MatDialog} from '@angular/material/dialog';
import {DoubleSlotDialogComponent} from '../../shared/double-slot-dialog/double-slot-dialog.component';
import {RadioGroup, RadioItem} from '../../shared/radio-group/radio-group';
import {TextInput} from '../../shared/text-input/text-input';
import {SelectInput} from '../../shared/select-input/select-input';

const SESSION_ONE_DOUBLE = 36;
const SESSION_TWO_DOUBLE = 37;

@Component({
    selector: 'app-registration',
    imports: [
        MatFormFieldModule,
        MatInputModule,
        MatButton,
        MatRadioModule,
        MatCardModule,
        RadioGroup,
        TextInput,
        SelectInput,
    ],
    templateUrl: './registration.html',
    styleUrl: './registration.scss',
})
export class Registration {

    #http = inject(HttpClient);
    #router = inject(Router);
    #dialog = inject(MatDialog);

    errors: WritableSignal<string[]> = signal([])
    registration = signal<RegistrationRequest>({
        first_name: '',
        last_name: '',
        email: '',
        university: '',
        faculty: '',
        slot1: -1,
        slot2: -1,
        slot3: -1,
        slot4: -1,
        present_after: -1
    });
    registrationForm = form(this.registration, (schemaPath) => {
        required(schemaPath.first_name, {message: 'First name is required'});
        required(schemaPath.last_name, {message: 'Last name is required'});
        required(schemaPath.email, {message: 'Email is required'});
        email(schemaPath.email, {message: 'This email address is not valid'});
        required(schemaPath.university, {message: 'University is required'});
        required(schemaPath.faculty, {
            message: 'Faculty is required',
            when: ({valueOf}) => valueOf(schemaPath.university) == 'yes'
        });
        min(schemaPath.slot1, 0, {message: 'Selecting a workshop for slot 1 is mandatory'});
        min(schemaPath.slot2, 0, {message: 'Selecting a workshop for slot 2 is mandatory'});
        min(schemaPath.slot3, 0, {message: 'Selecting a workshop for slot 3 is mandatory'});
        min(schemaPath.slot4, 0, {message: 'Selecting a workshop for slot 4 is mandatory'});
        min(schemaPath.present_after, 0, {message: 'Settings your prescence at the networking reception is mandatory'});
    });

    #sessions = httpResource<SessionDto[]>(() => '/api/sessions');

    slot1Sessions = computed(() => this.filterSessionsForSlot(1, this.#sessions.value()))
    slot2Sessions = computed(() => this.filterSessionsForSlot(2, this.#sessions.value()))
    slot3Sessions = computed(() => this.filterSessionsForSlot(3, this.#sessions.value()))
    slot4Sessions = computed(() => this.filterSessionsForSlot(4, this.#sessions.value()))

    filterSessionsForSlot(slot: number, sessions?: SessionDto[]): RadioItem[] {
        return sessions
            ?.filter((it: any) => it.timeslot === slot)
            ?.map((it: any) => ({
                label: `${it.title} (${it.available - it.registered} available)`,
                value: it.id,
                disabled: it.registered >= it.available,
            })) ?? [];
    }

    submit(event: Event) {
        this.errors.set([]);
        event.preventDefault();
        event.stopPropagation();
        if (!this.registrationForm().valid()) {
            const err = this.registrationForm().errorSummary()
                .filter(it => !!it.message)
                .map(it => it.message) as string[];
            this.errors.set(err);
            window.scrollTo({top: 0, behavior: 'smooth'});
            return;
        }
        this.#http.post<RegistrationRequest>('/api/registrations', this.registration())
            .pipe(
                catchError(error => {
                    const message = error.error.error ?? 'Something went wrong, please try again later';
                    this.errors.set([message]);
                    window.scrollTo({top: 0, behavior: 'smooth'});
                    return of(null);
                }),
            )
            .subscribe((res) => {
                if (res) {
                    const registration = {
                        ...res,
                        slot1: this.#sessions.value()?.find(it => it.id === res.slot1)?.title,
                        slot2: this.#sessions.value()?.find(it => it.id === res.slot2)?.title,
                        slot3: this.#sessions.value()?.find(it => it.id === res.slot3)?.title,
                        slot4: this.#sessions.value()?.find(it => it.id === res.slot4)?.title,
                    }
                    localStorage.setItem('registration', JSON.stringify(registration));
                    this.#router.navigate(['confirmation']);
                }
            });
    }

    doubleSlotSessionCheck(event: MatRadioChange, session: 1 | 2) {
        const toCheck = session === 1 ? SESSION_ONE_DOUBLE : SESSION_TWO_DOUBLE;
        const keyToChange = session === 1 ? 'slot2' : 'slot1';
        const toChange = session === 1 ? SESSION_TWO_DOUBLE : SESSION_ONE_DOUBLE;

        if (event.value == toCheck) {
            this.#dialog.open(DoubleSlotDialogComponent)
                .afterClosed()
                .subscribe(() => {
                    this.registration.update(it => ({...it, [keyToChange]: toChange}))
                });
        } else {
            if (this.registration()[keyToChange] == toChange) {
                this.registration.update(it => ({...it, [keyToChange]: 0}))
            }
        }
    }
}
