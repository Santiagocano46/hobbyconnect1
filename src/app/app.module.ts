import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { RouterModule, Routes } from '@angular/router';
import { AppComponent } from './app.component';
import { LoginComponent } from './features/auth/login/login.component';
import { RegisterComponent } from './features/auth/register/register.component';
import { FeedComponent } from './features/feed/feed.component';
import { PostCreateComponent } from './features/posts/post-create/post-create.component';
import { PostListComponent } from './features/posts/post-list/post-list.component';

const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'feed', component: FeedComponent },
  { path: '', redirectTo: '/login', pathMatch: 'full' }
];

@NgModule({
  imports: [
    BrowserModule,
    FormsModule,
    RouterModule.forRoot(routes),
    AppComponent,        // ✅ IMPORTADO, no en declarations
    LoginComponent,
    RegisterComponent,
    FeedComponent,
    PostCreateComponent,
    PostListComponent
  ],
  providers: [],
  bootstrap: [AppComponent]  // sigue siendo el bootstrap
})
export class AppModule { }




