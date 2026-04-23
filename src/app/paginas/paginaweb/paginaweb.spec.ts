import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Paginaweb } from './paginaweb';

describe('Paginaweb', () => {
  let component: Paginaweb;
  let fixture: ComponentFixture<Paginaweb>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Paginaweb]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Paginaweb);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
