import {Component, ChangeDetectionStrategy, input, inject, computed} from '@angular/core';
import Question from "../../../model/Question";
import FillBlankQuestion from "../../../model/FillBlankQuestion";
import { MatList } from '@angular/material/list';
import {TranslatePipe, TranslateService} from "@ngx-translate/core";
import {FieldTree} from "@angular/forms/signals";
import {MatInput} from '@angular/material/input';
import {MatFormField} from '@angular/material/form-field';
import {FormField} from "@angular/forms/signals";

@Component({
    selector: 'app-quiz-question-header',
    templateUrl: './quiz-question-header.component.html',
    styleUrls: ['./quiz-question-header.component.scss'],
    changeDetection: ChangeDetectionStrategy.Eager,
    imports: [MatList, TranslatePipe, MatInput, MatFormField, FormField]
})
export class QuizQuestionHeaderComponent {

  currentQuestionAlv = input<Question>(new FillBlankQuestion("Yes"));
  formRoot = input.required<FieldTree<{
    multipleChoiceCtrl: string;
    multipleAnswerCtrl: string[];
    exampleCtrl: string;
    fillBlankCtrl: string[];
  }, string | number, "writable">>();
  onValueChange = input<(event: any) => void>();
  public translateService = inject(TranslateService);
  public questionStatement = computed(()=>this.currentQuestionAlv()?.display())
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

}
