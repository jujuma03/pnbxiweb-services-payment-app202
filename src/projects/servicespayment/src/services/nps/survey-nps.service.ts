import { inject, Injectable } from "@angular/core";
import { environment } from "../../../../../environments/environment";
import { HttpClient } from "@angular/common/http";
import { Observable, of } from "rxjs";
import { SaveSurveyRequest, SurveyNpsRequest } from "../../models/survey-nps.model";
import { getSurveyNpsMock, saveSurveyNpsMock } from "../../core/mocks/survey-nps.mock";

@Injectable({
  providedIn: 'root'
})
export class SurveyNpsService {

  private readonly apiUrlQn = `${environment.apiUrl}/bxipn/api/v1/information-administration/information/questionnps`;
  private readonly apiUrlSave = `${environment.apiUrl}/bxipn/api/v1/information-administration/information/saveresponsenps`;
  private readonly http = inject(HttpClient);

  getSurveyNps(request: SurveyNpsRequest): Observable<any> {
    if (environment.useMocks) return of(getSurveyNpsMock);
    return this.http.post<any>(this.apiUrlQn, request);
  }

  saveSurveyNps(request: SaveSurveyRequest): Observable<any> {
    if (environment.useMocks) return of(saveSurveyNpsMock);
    return this.http.post<any>(this.apiUrlSave, request);
  }
}
