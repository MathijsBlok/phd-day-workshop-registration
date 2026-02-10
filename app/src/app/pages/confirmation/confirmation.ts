import {Component, inject, OnInit} from '@angular/core';
import {DatePipe} from '@angular/common';
import {Router} from '@angular/router';

@Component({
    selector: 'app-confirmation',
    imports: [
        DatePipe
    ],
    templateUrl: './confirmation.html',
    styleUrl: './confirmation.scss',
})
export class Confirmation implements OnInit {

    registration = JSON.parse(localStorage.getItem('registration') ?? '{}');
    #router = inject(Router);

    ngOnInit() {
        if (!Object.keys(this.registration).length) {
            this.#router.navigate(['/']);
        }
    }
}
