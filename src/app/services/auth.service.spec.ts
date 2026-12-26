import { TestBed } from "@angular/core/testing";
import { provideHttpClient } from "@angular/common/http";
import { HttpTestingController, provideHttpClientTesting } from "@angular/common/http/testing";
import { environment } from "@neatnest/environments";
import { AuthService } from "./auth.service";

describe("AuthService", () => {
  const url = (path: string) => `${environment.apiUrl}/auth/${path}`;
  let service: AuthService;
  let http: HttpTestingController;

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(AuthService);
    http = TestBed.inject(HttpTestingController);
  });
  afterEach(() => http.verify());

  it("stores both tokens after login and trims the e-mail", () => {
    service.login(" ana@test.dev ", "secret").subscribe();
    const req = http.expectOne(url("login"));
    expect(req.request.body).toEqual({ email: "ana@test.dev", password: "secret" });
    req.flush({ accessToken: "a1", refreshToken: "r1" });

    expect(localStorage.getItem("token")).toBe("a1");
    expect(localStorage.getItem("refresh_token")).toBe("r1");
  });

  it("shares one refresh between simultaneous callers", () => {
    localStorage.setItem("refresh_token", "r1");
    const received: string[] = [];
    service.refresh().subscribe((token) => received.push(token));
    service.refresh().subscribe((token) => received.push(token));
    http.expectOne(url("refresh")).flush({ accessToken: "a2", refreshToken: "r1" });
    expect(received).toEqual(["a2", "a2"]);

    service.refresh().subscribe();
    http.expectOne(url("refresh")).flush({ accessToken: "a3", refreshToken: "r1" });
    expect(localStorage.getItem("token")).toBe("a3");
  });

  it("logs out locally even when the server is unreachable", () => {
    localStorage.setItem("token", "a1");
    localStorage.setItem("refresh_token", "r1");
    let done = false;
    service.logout().subscribe(() => (done = true));
    const req = http.expectOne(url("logout"));
    expect(req.request.body).toEqual({ refreshToken: "r1" });
    req.error(new ProgressEvent("error"));

    expect(done).toBeTrue();
    expect(localStorage.length).toBe(0);
  });
});
