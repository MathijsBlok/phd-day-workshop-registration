import {Component, inject} from '@angular/core';
import {MatDialogModule, MatDialogRef} from '@angular/material/dialog';
import {MatButtonModule} from '@angular/material/button';

@Component({
    templateUrl: './double-slot-dialog.component.html',
    styleUrls: ['./double-slot-dialog.component.scss'],
    imports: [
        MatDialogModule,
        MatButtonModule
    ]
})
export class DoubleSlotDialogComponent {

    dialogRef: MatDialogRef<DoubleSlotDialogComponent> = inject(MatDialogRef);

    close(): void {
        this.dialogRef.close();
    }
}
