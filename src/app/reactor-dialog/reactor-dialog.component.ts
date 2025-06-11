import { CommonModule } from '@angular/common';
import { Component, OnInit, Inject } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { Reactor } from '../models/reactor';
import { RepositoryService } from '../services/repository.service';
import { Subscription } from 'rxjs';
import { environment } from '../environments/environment';
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-reactor-dialog',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './reactor-dialog.component.html',
  styleUrls: ['./reactor-dialog.component.css']
})
export class ReactorDialogComponent implements OnInit {



    repositorySubscription: Subscription = new Subscription();
  
    serviceHost = environment.reactorServiceHost;


  constructor(
    public dialogRef: MatDialogRef<ReactorDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public reactor: Reactor) {

  }

  saveDialog(reactor: Reactor) {

    console.log('saveDialog' + reactor.type + ' ' + reactor.manufacturer + ' ' + reactor.serialNumber);
    this.dialogRef.close(reactor);
  }

  cancelDialog() {
    console.log('cancelDialog');
    this.dialogRef.close(null);
  }

  ngOnInit() {
    console.log('ReactorDialogComponent.ngOnInit');
  }

}
