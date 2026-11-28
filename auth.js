import NextAuth from 'next-auth';
import CredentialsProvider from 'next-auth/providers/credentials';
import { authConfig } from './authconfig';
import { User } from './app/lib/models';
import { connectToDB } from './app/lib/utils';
import bcrypt from 'bcrypt';

const login = async (credentials) => {
  try {
    await connectToDB();
    const user = await User.findOne({
      username: credentials.username,
    }).select('+password');
    if (!user) throw new Error('Wrong credentials');

    const isPasswordCorrect = await bcrypt.compare(
      credentials.password,
      user.password,
    );
    if (!isPasswordCorrect) throw new Error('Wrong credentials!');

    return user;
  } catch (error) {
    console.log(error);
    throw new Error('Failed to login');
  }
};

export const { signIn, signOut, auth } = NextAuth({
  ...authConfig,
  providers: [
    CredentialsProvider({
      async authorize(credentials) {
        try {
          const user = await login(credentials);
          return {
            id: user.id,
            username: user.username,
            email: user.email,
            img: user.img,
            isAdmin: user.isAdmin,
          };
        } catch (error) {
          return null;
        }
      },
    }),
  ],
});
