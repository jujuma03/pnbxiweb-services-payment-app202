export interface SurveyNpsRequest {
  CodTransService: string;
}

export interface SurveyResponse {
  header: SurveyHeader;
  body: SurveyItem[];
}

export interface SurveyHeader {
  codeStatus: string;
  messageStatus: string;
}

export interface SurveyItem {
  codTransService: string;
  descTransService: string;
  codGrupo: string;
  desGrupo: string;
  desQuestion: string;
  visibilytime: number;
  visibilytimeCancel: number;
  timeLimit: number;
  timeLimitCancel: number;
  isTimeLimit: boolean;
  isTimeLimitCancel: boolean;
  idSerQuest: number;
}

export interface SaveSurveyRequest {
  IdSerQuest: number;
  Score: number;
  Comentario: string;
  Channel: string;
  SO: string;
  Model: string;
}

export interface SaveSurveyResponse {
  header: SurveyHeader;
  body: SaveSurvey;
}

export interface SaveSurvey {
  result: boolean;
}
