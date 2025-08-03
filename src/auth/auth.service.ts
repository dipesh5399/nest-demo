import { Injectable } from '@nestjs/common';

@Injectable()
export class AuthService {
    login() { return "from service login" }
    signup() { return "from service signup" }
}
