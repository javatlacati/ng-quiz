import {QuestionGenerationStrategy} from "./QuestionGenerationStrategy";
import {OneExampleQuestion} from "../../model/OneExampleQuestion";
import Question from "../../model/Question";
import {QuestionFormModel} from "../../components/questiongen/questiongen.component";
import defaultToBlankAndTrim from "../../util/utils";

export class OneExampleGenerationStrategy implements QuestionGenerationStrategy {
  questionTypeAbreviation = 'OE';

  resetModel(): QuestionFormModel {
    return {
      questionType: 'OneExampleQuestion',
      questionText: '',
      answer: '',
      explanation: '',
      vetted: true,
      correctChoiceIdx: 0,
      multipleAnswerCorrect: false,
      difficulty: 'Easy',
      category: 'default',
      optionToBeAdded: '',
      choices: [],
      correctAnswers: []
    }
  }

  generateQuestion(questionGenerationModel: QuestionFormModel): Question {
    const question = new OneExampleQuestion(questionGenerationModel.vetted ? 'v' : 'n')
    question.text = questionGenerationModel.questionText;
    question.answer = questionGenerationModel.answer;
    question.category = defaultToBlankAndTrim(questionGenerationModel.category);
    question.explanation = questionGenerationModel.explanation;
    question.choices = questionGenerationModel.choices;
    return question;
  }

  generateEnunciate(currentQuestion: OneExampleQuestion, difficulty: number, correctChoiceIdx: number): string {
    return `${this.questionTypeAbreviation}@@${currentQuestion.vettedOrTrial}@@${currentQuestion.explanation}@@${currentQuestion.category}@@${difficulty}@@${currentQuestion.text}@@${currentQuestion.choices.join('@@')}`.replace(/\\n/g, ' ')
  }

}
