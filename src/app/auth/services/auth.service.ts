import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { LoginReq } from '../models/login-req.model';
import { ApiWrapper } from '../../shared/models/api-wrapper.model';
import { BehaviorSubject, delay, map, Observable, of, throwError } from 'rxjs';
import { environment } from '../../../environments/environment';
import { LoginResp } from '../models/login-resp.model';
import { TokenService } from './token.service';
import { IObjectKeys } from '../../shared/models/object-keys.model';
import { UserData } from '../../shared/models/user-data.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  apiURL = environment.apiUrl+'account/auth/';
  private loggedIn = new BehaviorSubject<boolean>(false);

   private users: UserData[] = [
    {
      id: '1',
      email: 'admin@gmail.com',
      isActive: true,
      profileId: '101',
      fullname: 'Admin Utama',
      no_telp: 1234567890,
      role: 'admin',
      password: 'admin',
    },
    {
      id: '2',
      email: 'user@gmail.com',
      isActive: true,
      profileId: '102',
      fullname: 'User Biasa',
      no_telp: 9876543210,
      role: 'user',
      password: 'user',
    }
  ];
  
  constructor(
    private httpClient: HttpClient,
    private tokenService: TokenService,
  ) { }

  login(data: LoginReq): Observable<LoginResp> {
    const foundUser = this.users.find(
      u => u.email === data.email && u.password === data.password
    );

    if (!foundUser) {
      return throwError(() => new Error('Email atau password salah!'));
    }

    if (!foundUser.isActive) {
      return throwError(() => new Error('Akun tidak aktif!'));
    }

    const randomToken = Math.random().toString(36).substring(2) + foundUser.id;

    this.tokenService.setAccessToken(randomToken);

    const response: LoginResp = {
      token: randomToken,
      akun: foundUser
    };

    this.tokenService.setUserData(response);

    return of(response).pipe(delay(1000));
  }
}
