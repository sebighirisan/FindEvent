import { CommonModule } from '@angular/common';
import { Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { forkJoin } from 'rxjs';
import { switchMap } from 'rxjs/operators';
import { EventCardComponent } from '../events/event-card/event-card.component';
import { UserProfileViewData, UserRelationData } from '../shared/models/user.model';
import { UsersApiService } from 'app/services/users-api.service';

@Component({
  selector: 'app-user-page',

  imports: [CommonModule, RouterLink, EventCardComponent],
  templateUrl: './user-page.component.html',
  styleUrl: './user-page.component.scss',
})
export class UserPageComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly usersApi = inject(UsersApiService);

  protected loading = true;
  protected viewData: UserProfileViewData | null = null;
  protected relation: UserRelationData | null = null;
  protected targetUserId = '';

  ngOnInit(): void {
    this.route.paramMap
      .pipe(
        switchMap((params) => {
          this.targetUserId = params.get('id') ?? '';
          this.loading = true;
          return forkJoin({
            viewData: this.usersApi.getUserProfileView(this.targetUserId),
            relation: this.usersApi.getUserRelation(this.targetUserId),
          });
        })
      )
      .subscribe(({ viewData, relation }) => {
        this.viewData = viewData;
        this.relation = relation;
        this.loading = false;
      });
  }

  protected toggleFollow(): void {
    if (!this.targetUserId) return;
    this.usersApi.toggleFollow(this.targetUserId).subscribe((relation) => {
      this.relation = relation;
    });
  }

  protected addFriend(): void {
    if (!this.targetUserId) return;
    this.usersApi.addFriend(this.targetUserId).subscribe((relation) => {
      this.relation = relation;
      this.usersApi.getUserProfileView(this.targetUserId).subscribe((viewData) => {
        this.viewData = viewData;
      });
    });
  }

  protected toggleBlock(): void {
    if (!this.targetUserId) return;
    this.usersApi.toggleBlock(this.targetUserId).subscribe((relation) => {
      this.relation = relation;
      this.usersApi.getUserProfileView(this.targetUserId).subscribe((viewData) => {
        this.viewData = viewData;
      });
    });
  }
}

