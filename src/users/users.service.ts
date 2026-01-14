import { Injectable } from '@nestjs/common';
import { User } from './entities/user.entity';
@Injectable()
export class UsersService {
  // Para este paso lo que se busca es simular una base de datos temporal, que cada ves que se
  //cancele el servicio este se limpiara y no se guardaran los datos.
  private users: User[] = [];
  private idCounter = 1;

  create(userData: Omit<User, 'id' | 'createdAt'>): User {
    const newUser: User = {
      id: this.idCounter++,
      ...userData,
      createdAt: new Date(),
    };
    this.users.push(newUser);
    return newUser;
  }

  findByEmail(email: string): User | undefined {
    return this.users.find((user) => user.email === email);
  }

  findById(id: number): User | undefined {
    return this.users.find((user) => user.id === id);
  }

  findAll(): Omit<User, 'password'>[] {
    return this.users.map((user: User) => {
      const { password: _, ...result } = user;
      return result;
    });
  }
}
