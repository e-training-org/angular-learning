import {
  AfterViewInit,
  ChangeDetectorRef,
  Component,
  EventEmitter,
  inject,
  Input,
  OnChanges,
  OnDestroy,
  OnInit,
  Output,
  SimpleChanges,
} from '@angular/core';
import { Button } from '../button/button';
import { Highlight } from '../../directives/highlight';
import { AppIf } from '../../directives/app-if';
import { Sample } from '../../services/sample';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';
interface ITodo {
  name: string;
  description: string;
  timestamp: Date;
  deadline?: Date;
  timeline: Date;
}

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive, CommonModule],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar implements OnInit, OnChanges, OnDestroy, AfterViewInit {
  canShow = false;
  placeholder = '';
  todos: Array<ITodo> = [];
  redColor = 'red';
  @Input() title = 'My Application';
  @Input() buttonValue = '';
  @Output() onClick = new EventEmitter<string>();
  @Input() externalCount = [];
  messageFromService = '';
  msg = inject(Sample).message;
  msg2 = new Sample();

  constructor(private cdr: ChangeDetectorRef, private sampleService: Sample) {}

  ngOnInit(): void {
    //this.placeholder = this.title;
    this.messageFromService = this.sampleService.message;
    console.log(this.msg, this.msg2.message);
  }

  sample() {
    this.onClick.emit('from navbar component');
  }

  ngAfterViewInit(): void {
    setTimeout(() => {
      this.placeholder = 'Changed after view init';
      console.log('View initialized');
      this.cdr.detectChanges();
    }, 2000);
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['title']) {
      console.log(changes['title'].currentValue);
      // this.placeholder = changes['title'].currentValue;
    }
  }

  updatePlaceholder() {}

  updateMessageInService() {
    // this.sampleService.setMessage('Updated message from Navbar');
    this.sampleService.setMessageSubject('Updated message subject from Navbar');
  }

  getPlaceholder() {
    return 'my placeholder';
  }

  //constructor(private userService: UserService) {}

  ngOnDestroy(): void {
    console.log('Navbar component destroyed');
  }
}
