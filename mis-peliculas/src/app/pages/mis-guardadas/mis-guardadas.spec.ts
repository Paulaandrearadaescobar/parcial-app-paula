import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MisGuardadas } from './mis-guardadas';

describe('MisGuardadas', () => {
  let component: MisGuardadas;
  let fixture: ComponentFixture<MisGuardadas>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MisGuardadas],
    }).compileComponents();

    fixture = TestBed.createComponent(MisGuardadas);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
