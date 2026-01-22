import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ContactExtra } from './contact-extra';

describe('ContactExtra', () => {
  let component: ContactExtra;
  let fixture: ComponentFixture<ContactExtra>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ContactExtra]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ContactExtra);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
