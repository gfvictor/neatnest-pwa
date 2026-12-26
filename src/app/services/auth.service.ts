import { Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { Observable, defer, of, throwError } from "rxjs";
import { catchError, finalize, map, shareReplay, tap } from "rxjs/operators";
import { environment } from "@neatnest/environments";

interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

@Injectable({
  providedIn: "root",
})
export class AuthService {
  private readonly authUrl = `${environment.apiUrl}/auth`;
  private refreshInFlight: Observable<string> | null = null;

  constructor(private http: HttpClient) {}

  login(email: string, password: string): Observable<void> {
    return this.http
      .post<AuthTokens>(`${this.authUrl}/login`, { email: email.trim(), password })
      .pipe(map((tokens) => this.store(tokens)));
  }

  register(name: string, email: string, password: string): Observable<void> {
    return this.http
      .post<AuthTokens>(`${this.authUrl}/register`, { name, email: email.trim(), password })
      .pipe(map((tokens) => this.store(tokens)));
  }

  refresh(): Observable<string> {
    if (this.refreshInFlight) return this.refreshInFlight;

    const refreshToken = localStorage.getItem("refresh_token");
    if (!refreshToken) return throwError(() => new Error("No session to refresh"));

    this.refreshInFlight = this.http
      .post<AuthTokens>(`${this.authUrl}/refresh`, { refreshToken })
      .pipe(
        tap((tokens) => this.store(tokens)),
        map((tokens) => tokens.accessToken),
        finalize(() => (this.refreshInFlight = null)),
        shareReplay(1),
      );

    return this.refreshInFlight;
  }

  logout(): Observable<void> {
    return defer(() => {
      const refreshToken = localStorage.getItem("refresh_token");
      this.clear();
      if (!refreshToken) return of(undefined);

      return this.http
        .post<void>(`${this.authUrl}/logout`, { refreshToken })
        .pipe(catchError(() => of(undefined)));
    });
  }

  clear(): void {
    localStorage.removeItem("token");
    localStorage.removeItem("refresh_token");
  }

  private store(tokens: AuthTokens): void {
    localStorage.setItem("token", tokens.accessToken);
    localStorage.setItem("refresh_token", tokens.refreshToken);
  }
}
