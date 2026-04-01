import { Injectable } from '@nestjs/common';

@Injectable()
export class UsersService {
  private readonly users = [
    {
      userId: 1,
      email: 'demo@example.com',
      password: '$2b$10$vI8Z7.5.5.5.5.5.5.5.5.5.5.5.5.5.5.5.5.5.5.5.5.5.5.5.5', // 'password' hashed
      name: 'Demo User',
    },
  ];

  async findOne(email: string): Promise<any | undefined> {
    return this.users.find(user => user.email === email);
  }

  async create(user: any): Promise<any> {
    const newUser = {
      ...user,
      userId: this.users.length + 1,
    };
    this.users.push(newUser);
    return newUser;
  }
}
