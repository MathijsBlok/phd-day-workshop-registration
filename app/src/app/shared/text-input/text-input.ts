import {Component, input} from '@angular/core';
import {MatError, MatFormField, MatInput, MatLabel} from '@angular/material/input';
import {Field, FieldTree, ValidationError} from '@angular/forms/signals';

@Component({
    selector: 'app-text-input',
    imports: [
        MatError,
        MatFormField,
        MatInput,
        MatLabel,
        Field
    ],
    templateUrl: './text-input.html',
    styleUrl: './text-input.scss',
})
export class TextInput {

    control = input.required<FieldTree<string, string>>();
    label = input.required();

    mapErrors(errors: ValidationError[]) {
        return errors.map(it => it.message).join(', ');
    }
}
