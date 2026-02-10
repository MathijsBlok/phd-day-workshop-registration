import {Component, input, output} from '@angular/core';
import {MatError} from '@angular/material/input';
import {MatRadioButton, MatRadioChange, MatRadioGroup} from '@angular/material/radio';
import {Field, FieldTree, ValidationError} from '@angular/forms/signals';

export interface RadioItem {
    label: string;
    value: any;
    disabled?: boolean;
}

@Component({
    selector: 'app-radio-group',
    imports: [
        MatError,
        MatRadioButton,
        MatRadioGroup,
        Field,
    ],
    templateUrl: './radio-group.html',
    styleUrl: './radio-group.scss',
})
export class RadioGroup {

    control = input.required<FieldTree<number | string, string>>();
    label = input.required();
    options = input.required<RadioItem[]>();

    change = output<MatRadioChange>();

    mapErrors(errors: ValidationError[]) {
        return errors.map(it => it.message).join(', ');
    }
}
