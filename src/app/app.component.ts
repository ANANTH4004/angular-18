import { CommonModule, NgStyle } from '@angular/common';
import {
  Component,
  ElementRef,
  input,
  QueryList,
  ViewChild,
  viewChild,
  ViewChildren,
} from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ChildComponent } from './child/child.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, NgStyle, CommonModule, ChildComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  @ViewChild('para', { static: false })
  para!: ElementRef<HTMLInputElement>;

  @ViewChildren('para') viewChil!: QueryList<ElementRef<HTMLElement>>;
  @ViewChild('child', { static: false })
  child!: ChildComponent;

  paragraph = viewChild('para');
  input = input();

  title = 'angular-18';
  value: boolean = false;

  changeColor() {
    console.log(this.child);
    console.log('view child', this.viewChil);
    console.log(this.child.color);
    console.log('para signal', this.paragraph());
    this.value = !this.value;
    this.para.nativeElement.textContent = 'content changed';
    this.para.nativeElement.innerText = 'content changed';
    // change the para content
  }
}
