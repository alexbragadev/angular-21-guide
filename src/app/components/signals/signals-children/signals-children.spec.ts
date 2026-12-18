import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SignalsChildren } from './signals-children';

describe('SignalsChildren', () => {
  let component: SignalsChildren;
  let fixture: ComponentFixture<SignalsChildren>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SignalsChildren],
    }).compileComponents();

    fixture = TestBed.createComponent(SignalsChildren);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
