import { Component } from "@angular/core";
import { CommonModule, NgOptimizedImage } from "@angular/common";
import { HttpErrorResponse } from "@angular/common/http";
import { Router } from "@angular/router";
import { FormsModule } from "@angular/forms";
import { AuthService } from "@neatnest/services";
import { ArrowsComponent, FooterComponent, fadeInOut } from "@neatnest/common";

@Component({
  selector: "app-register",
  standalone: true,
  imports: [CommonModule, FormsModule, NgOptimizedImage, FooterComponent, ArrowsComponent],
  templateUrl: "./register.component.html",
  animations: [fadeInOut],
})
export class RegisterComponent {
  name = "";
  email = "";
  password = "";
  errorMessage = "";
  isLoading = false;

  constructor(
    private router: Router,
    private auth: AuthService,
  ) {}

  register(): void {
    this.isLoading = true;
    this.errorMessage = "";

    this.auth.register(this.name, this.email, this.password).subscribe({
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
    if (err.status === 400) return "Confira o e-mail e use uma senha de pelo menos 8 caracteres.";
    if (err.status === 403) return err.error?.message ?? "Cadastro fechado.";
    if (err.status === 409) return "Este e-mail já está cadastrado.";
    if (err.status === 429) return "Muitas tentativas. Aguarde um minuto e tente de novo.";
    return "Não foi possível conectar ao servidor. Tente novamente.";
  }

  navigateToLogin() {
    void this.router.navigate(["/login"]);
  }
}
