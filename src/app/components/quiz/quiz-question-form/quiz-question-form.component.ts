import {Component, input, inject, computed} from '@angular/core';
import {ReactiveFormsModule} from "@angular/forms";
import Question from "../../../model/Question";
import {MatSelect, MatOption} from "@angular/material/select";
import FillBlankQuestion from "../../../model/FillBlankQuestion";
import {MatInput} from '@angular/material/input';
import {MatFormField} from '@angular/material/form-field';
import {FieldTree, FormField, FormRoot} from "@angular/forms/signals";
import {TranslatePipe, TranslateService} from "@ngx-translate/core";

@Component({
  selector: 'app-quiz-question-form',
  templateUrl: './quiz-question-form.component.html',
  styleUrls: ['./quiz-question-form.component.scss'],
  imports: [ReactiveFormsModule, MatSelect, MatOption, MatInput, MatFormField, FormRoot, FormField, TranslatePipe]
})
export class QuizQuestionFormComponent {

  formRoot = input.required<FieldTree<{
    multipleChoiceCtrl: string;
    multipleAnswerCtrl: string[];
    exampleCtrl: string;
    fillBlankCtrl: string[];
  }, string | number, "writable">>();

  currentQuestionAlv = input<Question>(new FillBlankQuestion("Yes"));

  onValueChange = input<(event: any) => void>();

  currentQuestionOptions = input<{ label: string; value: string }[]>([]);

  completedQuiz = input<boolean>(false);

  debug = input(false);

  public translateService = inject(TranslateService);

  public fillBlankTextParts = computed(() => {
    if (this.currentQuestionAlv() instanceof FillBlankQuestion) {
      return (this.currentQuestionAlv() as FillBlankQuestion).getTextParts();
    }
    return [];
  })

  public fillBlankCount = computed(() => {
    if (this.currentQuestionAlv() instanceof FillBlankQuestion) {
      return (this.currentQuestionAlv() as FillBlankQuestion).getBlankCount();
    }
    return 0;
  })

  constructor() {
  }

  unescape(label: string): string {
    return new DOMParser().parseFromString(label, 'text/html').documentElement.textContent || '';
  }

}
