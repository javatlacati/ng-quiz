import {ComponentFixture, TestBed} from '@angular/core/testing';

import {QuizQuestionFormComponent} from './quiz-question-form.component';
import {provideTranslateService} from "@ngx-translate/core";
import {ComponentRef} from "@angular/core";

describe('QuizQuestionFormComponent', () => {
  let component: QuizQuestionFormComponent;
  let fixture: ComponentFixture<QuizQuestionFormComponent>;
  let componentRef: ComponentRef<QuizQuestionFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [QuizQuestionFormComponent],
      providers: [provideTranslateService({fallbackLang: 'es'})]
    })
      .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(QuizQuestionFormComponent);
    componentRef = fixture.componentRef;
    component = fixture.componentInstance;
    componentRef.setInput('formRoot', {
      multipleChoiceCtrl: '',
      multipleAnswerCtrl: [],
      exampleCtrl: '',
      fillBlankCtrl: '',
    });
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
