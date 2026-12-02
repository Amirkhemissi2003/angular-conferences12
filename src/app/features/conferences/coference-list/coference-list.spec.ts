import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CoferenceList } from './coference-list';

describe('CoferenceList', () => {
  let component: CoferenceList;
  let fixture: ComponentFixture<CoferenceList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CoferenceList],
    }).compileComponents();

    fixture = TestBed.createComponent(CoferenceList);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
