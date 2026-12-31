import {Component, OnInit, ChangeDetectionStrategy, inject, signal} from '@angular/core';
import Question from "../../model/Question";
import MultipleChoiceQuestion from "../../model/MultipleChoiceQuestion";
import {PageEvent, MatPaginator} from "@angular/material/paginator";
import {QuestionSubscription} from "../../subscriptions/QuestionSubscription";
import FillBlankQuestion from "../../model/FillBlankQuestion";
import {MatCard, MatCardContent, MatCardActions} from '@angular/material/card';
import {TranslatePipe, TranslateService} from "@ngx-translate/core";

@Component({
  selector: 'app-feedback',
  templateUrl: './feedback.component.html',
  styleUrls: ['./feedback.component.sass'],
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [MatCard, MatCardContent, MatCardActions, MatPaginator, TranslatePipe]
})
export class FeedbackComponent implements OnInit {

  preguntaActualIdx = signal(1)
  laPreguntaActual = signal<Question>(new FillBlankQuestion("Yes"));
  currentQuestionOptions = signal<{ label: string; value: number }[]>([])
  public translateService = inject(TranslateService);
  private questionSubscription = inject(QuestionSubscription);
  questionsData = this.questionSubscription.currentSharedQuestions;

  ngOnInit(): void {
    if (this.questionsData().length > 0)
      this.laPreguntaActual.set(this.questionsData()[0]);
    this.handleQuestionChange();
  }

  public handleQuestionChange(event?: PageEvent) {
    this.preguntaActualIdx.set(event?.pageIndex || 0);
    this.laPreguntaActual.set(this.questionsData()[this.preguntaActualIdx()]);
    let subtype = this.laPreguntaActual.constructor.name;
    switch (subtype) {
      case 'FillBlankQuestion':

        // TODO detectar el número de espacios a llenar requeridos y ponerlo en el texto de la pregunta como inputs
        break;
      case 'MultipleAnswerQuestion':
      case 'OneExampleQuestion':
      case 'MultipleChoiceQuestion':
        let choices: string[] = (this.laPreguntaActual() as MultipleChoiceQuestion).choices;
        this.currentQuestionOptions.set(choices.map((choice, idx) => {
          return {
            value: idx,
            label: choice
          }
        }));
        break;
    }
  }

  showAnswer(index: string): string {
    if (!index) return '';

    if (this.laPreguntaActual.constructor.name === 'MultipleAnswerQuestion') {
      try {
        const indices = JSON.parse(index);
        if (Array.isArray(indices)) {
          return indices.map(idx => this.currentQuestionOptions()[idx]?.label || '').join(', ');
        }
      } catch (e) {
        const indices = index.split(/[ ,]+/).filter(i => i);
        return indices.map(idx => this.currentQuestionOptions()[parseInt(idx)]?.label || '').join(', ');
      }
    }

    if (this.laPreguntaActual.constructor.name === 'MultipleChoiceQuestion') {
      return this.currentQuestionOptions()[parseInt(index)]?.label || '';
    }
    return index;
  }

  // questionChanged() {
  //   let daQuestion: Question; //= this.$route.params.questions[this.preguntaActual - 1] as unknown as Question;
  //   let savedAnswer = daQuestion.userAnswer;
  //   console.log(`saved user answer: ${savedAnswer}`)
  //   if (savedAnswer === '') {
  //     this.selectedAnswer = null
  //   } else {
  //     let className = daQuestion.constructor.name;
  //     console.log(`className:${className}`)
  //     switch (className) {
  //       case 'MultipleChoiceQuestion':
  //         let daQuestionElementElement = (daQuestion as MultipleChoiceQuestion).choices[savedAnswer];
  //         console.log(`saved answer value:${daQuestionElementElement}`)
  //         console.log(`saved answer value:${daQuestionElementElement}`)
  //         this.selectedAnswer = {value: ~~savedAnswer, label: daQuestionElementElement}
  //         break;
  //     }
  //   }
  // }

}
