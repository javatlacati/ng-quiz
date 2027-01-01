import {QuestionParseStrategy} from "./QuestionParseStrategy";
import Question from "../../model/Question";
import DatasetLoader from "../DatasetLoader";
import MultipleAnswerQuestion from "../../model/MultipleAnswerQuestion";

export class MultipleAnswerParseStrategy implements QuestionParseStrategy{
  parse(questarray: string[]) {
    let vettedness: string = "v" === questarray[1] ? Question.VETTED : Question.TRIAL;
    let explanation: string = questarray[2];
    let category: string = questarray[3];
    let difficulty: string = questarray[4];
    let questionText: string = questarray[5];//this.formateaPregunta(questarray[5]);
    let choices: Map<string, boolean> = this.parseChoicesMap(questarray.slice(6, questarray.length));
    return this.addMultipleAnswerQuestion( vettedness, explanation, questionText,
      category, difficulty, choices);
  }

  parseChoicesMap(questionMapArr: string[]): Map<string, boolean> {
    let questarray: string[] = questionMapArr.slice(0, questionMapArr.length / 2);
    let strAnswerValidities: string[] = questionMapArr.slice(questionMapArr.length / 2);
    let answerValidities: boolean[] = strAnswerValidities.map(
      (booleanAnswer) => "true" === booleanAnswer.toLowerCase());
    return this.createAnswerChoicesMap(questarray, answerValidities);
  }

  createAnswerChoicesMap(answerTexts: string[], answerValidities: boolean[]): Map<string, boolean> {
    let numsOfAnswers = answerTexts.length;
    if (numsOfAnswers !== answerValidities.length) {
      throw new Error("Answer texts should match answer values one by one");
    }
    let hashMap = new Map<string, boolean>();
    for (let answIdx = 0; answIdx < answerTexts.length; answIdx++) {
      hashMap.set(answerTexts[answIdx], answerValidities[answIdx]);
    }
    return hashMap;
  }

  addMultipleAnswerQuestion( vettedness: string, explanation: string, questionText: string, category: string, difficulty: string, answerChoicesMap: Map<string, boolean>) {
    let choiceQuestion = new MultipleAnswerQuestion(vettedness);
    choiceQuestion.explanation = explanation;
    choiceQuestion.text = questionText;
    choiceQuestion.category = category;
    choiceQuestion.difficulty = DatasetLoader.str2difficulty(difficulty);
    //TODO shuffle choices map
    choiceQuestion.choices = Array.from(answerChoicesMap.keys());
    const correctIndices: number[] = [];
    Array.from(answerChoicesMap.values()).forEach((value: boolean, idx: number) => {
      if (value) {
        correctIndices.push(idx);
      }
    });
    choiceQuestion.answer = correctIndices.join(' ');
    choiceQuestion.correctAnswers = correctIndices.map(idx => `${idx}`);
    return choiceQuestion;
  }

}
