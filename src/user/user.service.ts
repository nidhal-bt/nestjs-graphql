import { Injectable } from '@nestjs/common';
import { User } from './models/user';
import { CreateUserInput } from './dto/input/create-user.input';
import { UpdateUserInput } from './dto/input/update-user.input';
import { GetUserArgs } from './dto/args/get-user.args';
import { GetUsersArgs } from './dto/args/get-users.args';
import { DeleteUserInput } from './dto/input/delete-user.input';
import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class UserService {
  private users: User[] = [
    {
      email: 'nidhal',
      password: 'password',
      age: 22,
      userId: 'sdjqsdkjhqsdjkqsdjk',
    },
  ];

  public createUser(createUserData: CreateUserInput): User {
    const user: User = {
      userId: Math.random().toString(),
      ...createUserData,
    };

    this.users.push(user);
    return user;
  }

  public updateUser(updateUserData: UpdateUserInput): User {
    const updatedUser = this.users.find(
      ({ userId }) => userId === updateUserData.userId,
    );

    Object.assign(updatedUser, updateUserData);

    return updatedUser;
  }

  public getUser(getUserArgs: GetUserArgs): User {
    return this.users.find(({ userId }) => userId === getUserArgs.userId);
  }

  public getUserByEmail(email: string): User | undefined {
    return this.users.find((user) => user.email === email);
  }

  public getUsers(getUserArgss: GetUsersArgs): User[] {
    return this.users.filter(({ userId }) =>
      getUserArgss.userIds.includes(userId),
    );
  }

  public deleteUser(deleteUserData: DeleteUserInput): User {
    const userIndex = this.users.findIndex(
      ({ userId }) => deleteUserData.userId === userId,
    );
    const user = this.users[userIndex];
    this.users.filter(({ userId }) => deleteUserData.userId !== userId);

    return user;
  }
}
