import { Component } from '@angular/core';
import { PostCreateComponent } from '../posts/post-create/post-create.component';
import { PostListComponent } from '../posts/post-list/post-list.component';

@Component({
  selector: 'app-feed',
  standalone: true,
  imports: [PostCreateComponent, PostListComponent],
  templateUrl: './feed.component.html'
})
export class FeedComponent {}




