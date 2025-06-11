import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RepositoryService } from '../services/repository.service';
import { environment } from '../environments/environment';
import { Subscription } from 'rxjs';
import { MatDialog } from '@angular/material/dialog';
import { MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatTableModule } from '@angular/material/table';
import { Reactor } from '../models/reactor';
import { ReactorDialogComponent } from '../reactor-dialog/reactor-dialog.component';

@Component({
  selector: 'app-list',
  standalone: true,
  imports: [CommonModule, MatTableModule, MatDialogModule, MatButtonModule, MatIconModule, MatFormFieldModule, MatInputModule],
  templateUrl: './list.component.html',
  styleUrls: ['./list.component.css']
})
export class ListComponent implements OnInit, OnDestroy {


  repositorySubscription: Subscription = new Subscription();

  serviceHost = environment.reactorServiceHost;

  reactors: Reactor[] = Array<Reactor>();

  reactorStatus = '';

  displayedColumns = ['manufacturer', 'type', 'serialNumber', 'locationDescription', 'actions'];

  constructor(private service: RepositoryService, public dialog: MatDialog) { }

    showReactorCreateDialog() {
    const dialogRef = this.dialog.open(ReactorDialogComponent, {
      data: new Reactor('', 0, '', '', '', '', '', ''),
      width: '550px',
      height: '500px'
    });
    dialogRef.afterClosed().subscribe(result => {
      console.log('The dialog was closed');
      if (result) {
        console.log('Dialog result:', result.type, result.manufacturer, result.serialNumber);
        this.postReactor(result);
      } else {
        console.log('Dialog was cancelled');
      }
    });
  }

  showReactorEditDialog(reactor: Reactor) {

    console.log(reactor);

    const dialogRef = this.dialog.open(ReactorDialogComponent, {  
      data:  reactor,
      width: '550px',
      height: '500px'
    }); 
    dialogRef.afterClosed().subscribe(result => {
      console.log('The dialog was closed');
      if (result) {
        console.log('Dialog result:', result);
        this.putReactor(result);
      } else {
        console.log('Dialog was cancelled');
      }
    });
  }

  deleteReactor(reactor: Reactor) {
    console.log('Attempted delete');
  }

  getReactors() {
    this.repositorySubscription = this.service.getJsonObjects(this.serviceHost)
    .subscribe(
      (reactors: Reactor[]) => {
        this.reactors = reactors;
        console.log(reactors);
      },
      error => {
        this.reactorStatus = 'error';
        console.log(error);
      }
    );
  }

  putReactor(reactor: Reactor) {
    this.repositorySubscription = this.service.putJsonObject(this.serviceHost, JSON.stringify(reactor))
    .subscribe(
      (updatedReactor: Reactor) => {
        console.log('Updated reactor:', updatedReactor);
        this.getReactors();
      },
      error => {
        this.reactorStatus = 'error';
        console.log(error);
      }
    );
  }

    postReactor(reactor: Reactor) {
    this.repositorySubscription = this.service.postJsonObject(this.serviceHost, JSON.stringify(reactor))
    .subscribe(
      (newReactor: Reactor) => {
        console.log('Created reactor:', newReactor);
        this.getReactors();
      },
      error => {
        this.reactorStatus = 'error'; 
        console.log(error);
      }
    );
  }

  ngOnInit() {
    this.getReactors();
  }

  ngOnDestroy() {
    this.repositorySubscription.unsubscribe();
  }


}
