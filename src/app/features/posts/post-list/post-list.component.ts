import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-post-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './post-list.component.html'
})
export class PostListComponent {
  posts = [
    { content: 'hola hshd', date: new Date() },
    { content: 'Hola mundo', date: new Date() },
    { content: 'Otro post', date: new Date() }
  ];
}




