import {Component, OnInit, signal, computed, inject, effect} from '@angular/core';
import MultipleChoiceQuestion from "../../model/MultipleChoiceQuestion";
import Question from "../../model/Question";
import {Router} from "@angular/router";
import MultipleAnswerQuestion from "../../model/MultipleAnswerQuestion";
import FillBlankQuestion from "../../model/FillBlankQuestion";
import {QuestionSubscription} from "../../subscriptions/QuestionSubscription";
import {PageEvent, MatPaginator} from "@angular/material/paginator";
import {MatCard} from '@angular/material/card';
import {QuizQuestionHeaderComponent} from './quiz-question-header/quiz-question-header.component';
import {QuizQuestionFormComponent} from './quiz-question-form/quiz-question-form.component';
import {FieldTree, form} from "@angular/forms/signals";
import {OneExampleQuestion} from "../../model/OneExampleQuestion";
import {TranslatePipe, TranslateService} from "@ngx-translate/core";

@Component({
  selector: 'app-quiz',
  templateUrl: './quiz.component.html',
  styleUrls: ['./quiz.component.sass'],
  imports: [MatCard, QuizQuestionHeaderComponent, QuizQuestionFormComponent, MatPaginator, TranslatePipe]
})
export class QuizComponent implements OnInit {

  currentQuestionIndex = signal(1)
  currentQuestionAlv = signal<Question>(new FillBlankQuestion("Yes"));
  debug=signal(true)

  modelQuiz = signal({
    multipleChoiceCtrl: '',
    multipleAnswerCtrl: [] as string[],
    exampleCtrl: '',
    fillBlankCtrl: [] as string[]
  })

  quizForm: FieldTree<{
    multipleChoiceCtrl: string;
    multipleAnswerCtrl: string[];
    exampleCtrl: string;
    fillBlankCtrl: string[];
  }, string | number, "writable"> = form(this.modelQuiz)

  constructor() {
    effect(() => {
      const formValues = this.modelQuiz();
      const question = this.currentQuestionAlv();

      if (!question) {
        return;
      }

      const className = question.constructor.name;

      if (className === 'FillBlankQuestion') {
        const blankAnswers = formValues.fillBlankCtrl.join(' ');
        if (question.userAnswer !== blankAnswers) {
          question.userAnswer = blankAnswers;
          console.log('Effect updated userAnswer to:', question.userAnswer);

          const updatedQuestions = [...this.questionsData()];
          updatedQuestions[this.currentQuestionIndex()] = question;
          this.questionSubscription.updateSharedQuestions(updatedQuestions);
        }
      }
    });
  }

  currentQuestionOptions = computed(() => {
    if (this.currentQuestionAlv() instanceof MultipleChoiceQuestion || this.currentQuestionAlv() instanceof MultipleAnswerQuestion || this.currentQuestionAlv() instanceof OneExampleQuestion) {
      let choices: string[] = (this.currentQuestionAlv() as MultipleChoiceQuestion).choices;
      return choices.map((choice, idx) => {
        return {
          value: idx + "",
          label: choice
        }
      })
    }
    return []
  })
  public translateService = inject(TranslateService);
  protected readonly JSON = JSON;
  private questionSubscription = inject(QuestionSubscription);
  questionsData = this.questionSubscription.currentSharedQuestions;
  completedQuiz = computed(() => this.questionsData().every((aQuestion) => aQuestion.userAnswer != ''));
  private router = inject(Router);

  ngOnInit(): void {
    if (this.questionsData().length > 0) {
      this.currentQuestionAlv.set(this.questionsData()[0]);
    }
    // else{
    //   this.router.navigate(['/']);
    // }
    this.handleQuestionPaginatorChange();
  }

  onFormChange(event?: any): void {
    console.log('onFormChange called with event:', event);
    const formValues = this.modelQuiz();
    const question = this.currentQuestionAlv();
    const className = question.constructor.name;

    console.log('onFormChange called, formValues:', formValues);
    console.log('question type:', className);

    switch (className) {
      case 'MultipleChoiceQuestion':
        console.log("Valor del control multipleChoiceCtrl: " + formValues.multipleChoiceCtrl)
        question.userAnswer = event + '';
        console.log('userAnswer:', question.userAnswer);
        console.log('Set question.userAnswer to:', event);
        break;
      case 'OneExampleQuestion':
        question.userAnswer = (event?.target as HTMLTextAreaElement).value;
        console.log('Set userAnswer to:', question.userAnswer);
        break;
      case 'MultipleAnswerQuestion':
        question.userAnswer = event?.join(',');
        console.log('Set userAnswer to:', event);
        break;
      case 'FillBlankQuestion':
        // Handled by effect to ensure form values are updated first
        break;
    }

    console.log('question after update:', JSON.stringify(question));

    // Update the signal to trigger computed recalculation
    const updatedQuestions = [...this.questionsData()];
    this.currentQuestionAlv.set(question);
    console.log('currentQuestionAlv:', JSON.stringify(this.currentQuestionAlv()));
    updatedQuestions[this.currentQuestionIndex()] = this.currentQuestionAlv();
    this.questionSubscription.updateSharedQuestions(updatedQuestions);
    console.log('Updated questionsData');
  }


  public handleQuestionPaginatorChange(event?: PageEvent) {
    console.log("handleQuestionPaginatorChange calles with event: " + JSON.stringify(event))
    console.log('completedQuiz: ' + this.completedQuiz())
    this.currentQuestionIndex.set(event?.pageIndex || 0);
    this.currentQuestionAlv.set(this.questionsData()[this.currentQuestionIndex()]);

    // Update form values based on the new question's saved answer
    let subtype = this.currentQuestionAlv()?.constructor?.name;
    console.log("Current question:", JSON.stringify(this.currentQuestionAlv()))

    switch (subtype) {
      case 'FillBlankQuestion':
        const blankCount = (this.currentQuestionAlv() as FillBlankQuestion).getBlankCount();
        const savedAnswers = this.currentQuestionAlv().userAnswer ? this.currentQuestionAlv().userAnswer.split(' ') : [];
        const blankArray = Array.from({ length: blankCount }, (_, i) => savedAnswers[i] || '');
        this.modelQuiz.update(m => ({
          ...m,
          fillBlankCtrl: blankArray
        }));
        break;
      case 'OneExampleQuestion':
        this.modelQuiz.update(m => ({
          ...m,
          exampleCtrl: this.currentQuestionAlv().userAnswer || ''
        }));
        break;
      case 'MultipleAnswerQuestion':
        this.modelQuiz.update(m => ({
          ...m,
          multipleAnswerCtrl: this.currentQuestionAlv().userAnswer ? this.currentQuestionAlv().userAnswer.split(',') : []
        }));
        break;
      case 'MultipleChoiceQuestion':
        this.modelQuiz.update(m => ({
          ...m,
          multipleChoiceCtrl: this.currentQuestionAlv().userAnswer || ''
        }));
        break;
    }

    console.log(`questions updated: ${JSON.stringify(this.questionsData())}`)
    console.log(`all questions filled: ${JSON.stringify(this.questionsData().every((aQuestion) => aQuestion.userAnswer != ''))}`)
    console.log(`completedQuiz: ${JSON.stringify(this.completedQuiz())}`)
  }

  goToResults() {
    if (this.completedQuiz()) {
      console.log(`questions sent:${JSON.stringify(this.questionSubscription.currentSharedQuestions())}`)
      this.router.navigate(['/result'])
    } else {
      console.log('Quiz not completed')
    }
  }

}
