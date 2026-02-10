import {Component, input} from '@angular/core';
import {MatError, MatFormField, MatLabel} from '@angular/material/input';
import {Field, FieldTree, ValidationError} from '@angular/forms/signals';
import {MatOption, MatSelect} from '@angular/material/select';

export interface SelectItem {
    label: string;
    value: any;
}

@Component({
    selector: 'app-select-input',
    imports: [
        MatError,
        MatFormField,
        MatLabel,
        Field,
        MatSelect,
        MatOption
    ],
    templateUrl: './select-input.html',
    styleUrl: './select-input.scss',
})
export class SelectInput {

    control = input.required<FieldTree<string, string>>();
    label = input.required();
    options = input.required<SelectItem[]>();

    mapErrors(errors: ValidationError[]) {
        return errors.map(it => it.message).join(', ');
    }
}
