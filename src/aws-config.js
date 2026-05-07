import { Amplify } from 'aws-amplify';

export function configureAmplify() {
  Amplify.configure({
    Auth: {
      Cognito: {
        userPoolId: import.meta.env.VITE_USER_POOL_ID,
        userPoolClientId: import.meta.env.VITE_CLIENT_ID,
        loginWith: {
          oauth: {
            domain: import.meta.env.VITE_COGNITO_DOMAIN.replace('https://', ''),
            scopes: ['openid', 'email', 'phone'],
            redirectSignIn: [import.meta.env.VITE_REDIRECT_URI],
            redirectSignOut: ['http://localhost:5173'],
            responseType: 'code',
          },
        },
      },
    },
  });
}