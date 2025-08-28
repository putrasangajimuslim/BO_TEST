import { Component } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { LoginReq } from '../../models/login-req.model';
import { LoginResp } from '../../models/login-resp.model';
import { Router } from '@angular/router';
import { MessageService } from 'primeng/api';
import { Utils } from '../../../modules/utils/utils';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {
  loading: boolean = false;

  isLogin: boolean = false;

  formGroup: FormGroup = this.initFormGroup();

  dataSource!: LoginResp;

  role?: string;

  constructor(
    private authService: AuthService,
    private utils: Utils,
    private serviceToast: MessageService,
    private router: Router
  ) {  
  }

  initFormGroup(): FormGroup {
      return new FormGroup({
          username: new FormControl('', Validators.required),
          password: new FormControl('', Validators.required),
      });
  }

  login() {
    this.loading = true;
    if (this.formGroup.valid) {
      const formData = this.formGroup.value;
      const formnewData: LoginReq = {
        email: formData.username,
        password: formData.password,
      };

      this.authService.login(formnewData).subscribe({
        next: (resp: LoginResp) => {
          this.isLogin = true;
          this.dataSource = resp;

          const token =  resp.token;

          if (token) {
            this.utils.setLocalStorage('token', token);
          }
          this.router.navigate(['dashboard']);
          this.loading = false;
        },
        error: (err) => {
          this.serviceToast.add({
              key: 'tst',
              severity: 'error',
              summary: 'Maaf',
              detail: err.message,
          });

          setTimeout(() => {
              this.loading = false;
              this.router.navigate(['/'], {});
          }, 800);
        }
      });
    } else {
      this.isLogin = false;
      this.loading = false; // Set loading false jika form tidak valid
    }
  }
}

