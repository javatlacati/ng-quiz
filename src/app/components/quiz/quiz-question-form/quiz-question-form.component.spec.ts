import {ComponentFixture, TestBed} from '@angular/core/testing';

import {QuizQuestionFormComponent} from './quiz-question-form.component';
import {provideTranslateService} from "@ngx-translate/core";

describe('QuizQuestionFormComponent', () => {
  let component: QuizQuestionFormComponent;
  let fixture: ComponentFixture<QuizQuestionFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [QuizQuestionFormComponent],
      providers: [provideTranslateService({fallbackLang: 'es'})]
    })
      .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(QuizQuestionFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
