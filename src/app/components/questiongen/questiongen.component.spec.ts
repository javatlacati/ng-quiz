import {ComponentFixture, TestBed} from '@angular/core/testing';

import {QuestiongenComponent} from './questiongen.component';
import {provideTranslateService} from "@ngx-translate/core";

describe('QuestiongenComponent', () => {
  let component: QuestiongenComponent;
  let fixture: ComponentFixture<QuestiongenComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [QuestiongenComponent],
      providers: [provideTranslateService({fallbackLang: 'es'})]
    })
      .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(QuestiongenComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
