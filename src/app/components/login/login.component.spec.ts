import { TestBed } from "@angular/core/testing";
import { HttpErrorResponse } from "@angular/common/http";
import { Router } from "@angular/router";
import { of, throwError } from "rxjs";
import { AuthService } from "@neatnest/services";
import { LoginComponent } from "./login.component";

describe("LoginComponent", () => {
  const auth = jasmine.createSpyObj<AuthService>("AuthService", ["login"]);
  const router = jasmine.createSpyObj<Router>("Router", ["navigate"]);
  let component: LoginComponent;

  beforeEach(() => {
    router.navigate.calls.reset();
    TestBed.overrideComponent(LoginComponent, { set: { imports: [], template: "" } });
    TestBed.configureTestingModule({
      providers: [
        { provide: AuthService, useValue: auth },
        { provide: Router, useValue: router },
      ],
    });
    component = TestBed.createComponent(LoginComponent).componentInstance;
  });

  it("opens the dashboard after a successful login", () => {
    auth.login.and.returnValue(of(undefined));
    component.login();
    expect(router.navigate).toHaveBeenCalledOnceWith(["/dashboard"]);
  });

  it("tells wrong credentials, throttling and an offline server apart", () => {
    const messageFor = (status: number) => {
      auth.login.and.returnValue(throwError(() => new HttpErrorResponse({ status })));
      component.login();
      return component.errorMessage;
    };

    expect(messageFor(401)).toContain("credenciais");
    expect(messageFor(429)).toContain("Muitas tentativas");
    expect(messageFor(0)).toContain("conectar ao servidor");
    expect(component.isLoading).toBeFalse();
    expect(router.navigate).not.toHaveBeenCalled();
  });
});
