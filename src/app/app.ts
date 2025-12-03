import { Component, AfterViewInit, OnDestroy, ViewChild } from '@angular/core';
import { Subscription } from 'rxjs'; 
import { RouterOutlet } from '@angular/router';
import { Form } from './form/form';
import { List } from './list/list';
import { User } from './models';

@Component({
  selector: 'app-root',
  imports: [Form, List],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  // protected readonly title = signal('subscribe-app');

  @ViewChild(Form)
  form!:Form

  // friends and name are pushed to list.component
  friends:User[] = []
  name = ""
  sub$!:Subscription

  ngAfterViewInit() {
    console.info('>>> ngAfterViewInit active')
    // Data pulled from Child (Subscribe to event)
    this.sub$ = this.form.onNewUser.subscribe(
      (data:User) => {
        // Process data using method in Parent
        this.onNewUser(data)
      })
  }

  // Upon termination
  ngOnDestroy(): void {
    console.info('>>> ngOnDestroy activated')
    this.sub$.unsubscribe()
  }

  // User object pulled from form.component
  onNewUser(data:User) {
    console.info('>>> In app.component: Appending friends array and changing name')
    // Add User object to friends array
    this.friends = [...this.friends, data]
    // The latest User's name is pushed to list.component
    this.name = data.name
  }
}
