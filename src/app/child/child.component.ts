import { Component, ContentChild, ElementRef } from '@angular/core';

@Component({
  selector: 'app-child',
  standalone: true,
  imports: [],
  templateUrl: './child.component.html',
  styleUrl: './child.component.scss',
})
export class ChildComponent {
  color: string = 'red';
  @ContentChild('projectedPara', { static: false })
  projectedPara!: ElementRef<HTMLParagraphElement>;

  ngAfterContentInit() {
    // Now projectedPara is available
    console.log(this.projectedPara.nativeElement.textContent);
  }
}
