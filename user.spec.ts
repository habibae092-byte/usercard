import { TestBed } from '@angular/core/testing';
import { UserServecie } from './user.service';

describe('User', () => {
  let service: UserServecie;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(UserServecie);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
