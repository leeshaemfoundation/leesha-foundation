import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, map } from 'rxjs';
import { CONSTANTS } from '../environments/constants';

interface GraphQLResponse<T> {
  data?: T;
  errors?: Array<{ message: string }>;
}

@Injectable({
  providedIn: 'root'
})
export class HasuraGraphqlService {
  constructor(private http: HttpClient) {}

  execute<T>(query: string, variables: Record<string, any> = {}): Observable<T> {
    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
      'x-hasura-admin-secret': CONSTANTS.hasura.adminSecret
    });

    return this.http
      .post<GraphQLResponse<T>>(
        CONSTANTS.hasura.endpoint,
        { query, variables },
        { headers }
      )
      .pipe(
        map((res) => {
          if (res.errors && res.errors.length > 0) {
            throw new Error(res.errors.map((e) => e.message).join('; '));
          }
          if (!res.data) {
            throw new Error('Empty response from Hasura');
          }
          return res.data;
        })
      );
  }
}
