import { HttpInterceptorFn, HttpErrorResponse } from "@angular/common/http";
import { inject } from "@angular/core";
import { Router } from "@angular/router";
import { catchError, switchMap } from "rxjs/operators";
import { throwError } from "rxjs";
import { environment } from "@neatnest/environments";
import { AuthService } from "@neatnest/services";

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  if (req.url.startsWith(`${environment.apiUrl}/auth/`)) return next(req);

  const router = inject(Router);
  const auth = inject(AuthService);

  const endSession = () => {
    auth.clear();
    void router.navigate(["/login"]);
  };

  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      if (error.status === 403) endSession();
      if (error.status !== 401) return throwError(() => error);

      return auth.refresh().pipe(
        catchError((refreshError: unknown) => {
          const serverUnavailable =
            refreshError instanceof HttpErrorResponse && refreshError.status !== 401;
          if (serverUnavailable) return throwError(() => refreshError);

          endSession();
          return throwError(() => error);
        }),
        switchMap((token) => next(req.clone({ setHeaders: { Authorization: `Bearer ${token}` } }))),
      );
    }),
  );
};
