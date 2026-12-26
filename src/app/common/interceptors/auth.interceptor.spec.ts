import { TestBed } from "@angular/core/testing";
import {
  HttpClient,
  HttpErrorResponse,
  provideHttpClient,
  withInterceptors,
} from "@angular/common/http";
import { HttpTestingController, provideHttpClientTesting } from "@angular/common/http/testing";
import { Router } from "@angular/router";
import { environment } from "@neatnest/environments";
import { authInterceptor } from "./auth.interceptor";

describe("authInterceptor", () => {
  const room = `${environment.apiUrl}/room/1`;
  const refresh = `${environment.apiUrl}/auth/refresh`;
  const unauthorized = { status: 401, statusText: "Unauthorized" };
  let http: HttpTestingController;
  let client: HttpClient;
  let router: jasmine.SpyObj<Router>;

  beforeEach(() => {
    localStorage.clear();
    localStorage.setItem("token", "old");
    localStorage.setItem("refresh_token", "r1");
    router = jasmine.createSpyObj<Router>("Router", ["navigate"]);
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(withInterceptors([authInterceptor])),
        provideHttpClientTesting(),
        { provide: Router, useValue: router },
      ],
    });
    http = TestBed.inject(HttpTestingController);
    client = TestBed.inject(HttpClient);
  });
  afterEach(() => http.verify());

  it("renews an expired token and repeats the request", () => {
    let body: unknown;
    client.get(room).subscribe((res) => (body = res));
    http.expectOne(room).flush(null, unauthorized);
    http.expectOne(refresh).flush({ accessToken: "new", refreshToken: "r1" });
    const retry = http.expectOne(room);
    expect(retry.request.headers.get("Authorization")).toBe("Bearer new");
    retry.flush({ id: "1" });

    expect(body).toEqual({ id: "1" });
    expect(router.navigate).not.toHaveBeenCalled();
  });

  it("goes to login when the session is no longer valid", () => {
    let status = 0;
    client.get(room).subscribe({ error: (err: HttpErrorResponse) => (status = err.status) });
    http.expectOne(room).flush(null, unauthorized);
    http.expectOne(refresh).flush(null, unauthorized);

    expect(status).toBe(401);
    expect(localStorage.length).toBe(0);
    expect(router.navigate).toHaveBeenCalledOnceWith(["/login"]);
  });

  it("keeps the session when the server is down during the renewal", () => {
    let status = -1;
    client.get(room).subscribe({ error: (err: HttpErrorResponse) => (status = err.status) });
    http.expectOne(room).flush(null, unauthorized);
    http.expectOne(refresh).error(new ProgressEvent("error"));

    expect(status).toBe(0);
    expect(localStorage.getItem("refresh_token")).toBe("r1");
    expect(router.navigate).not.toHaveBeenCalled();
  });

  it("leaves login errors for the login page", () => {
    let status = 0;
    client
      .post(`${environment.apiUrl}/auth/login`, {})
      .subscribe({ error: (err: HttpErrorResponse) => (status = err.status) });
    http.expectOne(`${environment.apiUrl}/auth/login`).flush(null, unauthorized);

    expect(status).toBe(401);
    expect(router.navigate).not.toHaveBeenCalled();
  });
});
