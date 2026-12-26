import { Component } from "@angular/core";
import { CommonModule, NgOptimizedImage } from "@angular/common";
import { HttpErrorResponse } from "@angular/common/http";
import { Router } from "@angular/router";
import { FormsModule } from "@angular/forms";
import { AuthService } from "@neatnest/services";
import { ArrowsComponent, FooterComponent, fadeInOut } from "@neatnest/common";

@Component({
  selector: "app-login",
  standalone: true,
  imports: [CommonModule, FormsModule, NgOptimizedImage, FooterComponent, ArrowsComponent],
  templateUrl: "./login.component.html",
  animations: [fadeInOut],
})
export class LoginComponent {
  identifier: string = "";
  password: string = "";
  errorMessage: string = "";
  isLoading: boolean = false;

  constructor(
    private router: Router,
    private auth: AuthService,
  ) {}

  login(): void {
    this.isLoading = true;
    this.errorMessage = "";

    this.auth.login(this.identifier, this.password).subscribe({
      next: () => {
        this.isLoading = false;
        void this.router.navigate(["/dashboard"]);
      },
      error: (err: HttpErrorResponse) => {
        this.isLoading = false;
        this.errorMessage = this.describeError(err);
      },
    });
  }

  private describeError(err: HttpErrorResponse): string {
    if (err.status === 429) return "Muitas tentativas. Aguarde um minuto e tente de novo.";
    if (err.status === 400 || err.status === 401)
      return "Erro ao fazer login. Verifique suas credenciais.";
    return "Não foi possível conectar ao servidor. Tente novamente.";
  }

  navigateToRecovery() {
    void this.router.navigate(["/recovery"]);
  }

  navigateToRegister() {
    void this.router.navigate(["/register"]);
  }
}
