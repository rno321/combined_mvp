# Setting Up Unified.to Authentication

This guide explains how to set up Unified.to for user authentication in your application.

## 1. Create a Unified.to Account

1. Go to [unified.to](https://unified.to) and create an account
2. Log in to your dashboard

## 2. Configure Authentication Integrations

1. In the Unified.to dashboard, click on "Integrations" in the menu
2. Select "Authentication Integrations"
3. Activate the integrations you want to use for sign-in (Google, Microsoft, GitHub, etc.)
4. For each integration, you have two options:
   - Use Unified's branding (simpler but not recommended for production)
   - Create your own OAuth2 application credentials with each provider

## 3. Getting Your Own OAuth2 Credentials (Optional but Recommended for Production)

If you choose to use your own branding for the authentication pages, you'll need to:

1. Create developer applications with each provider (Google, Microsoft, etc.)
2. Obtain Client ID and Client Secret from each provider
3. Enter these credentials in the Unified.to dashboard for each integration

Unified.to provides guides for setting up OAuth2 credentials for common providers:
- Google: [How to Register a Google Developer App](https://unified.to/blog/how_to_register_a_google_developer_app_and_get_oauth_2_credentials)
- And other provider-specific guides in their documentation

## 4. Configure Environment Variables in Your Application

Create a `.env.local` file in your project root with the following variables:

```
# Unified.to Configuration
NEXT_PUBLIC_UNIFIED_WORKSPACE_ID=your_workspace_id_here
UNIFIED_WORKSPACE_SECRET=your_workspace_secret_here
```

The workspace ID and secret can be found in your Unified.to dashboard under Settings.

**Important:** Never expose your workspace secret in client-side code. Only use it in server-side API routes.

## 5. JWT Verification

When a user completes authentication, Unified.to will redirect them back to your application with a JWT token. This token should be verified on your server using your workspace secret.

The JWT contains user information like name and emails that you can use to identify and authenticate the user in your application.

## 6. Handling User Sessions

After verifying the JWT, you should:

1. Create or update the user record in your database
2. Establish a session for the authenticated user
3. Redirect them to the appropriate page in your application

## 7. Testing Your Integration

Test the authentication flow with different providers to ensure everything works correctly. You can use the demo mode initially and then switch to production settings once everything is working as expected.

## Additional Resources

- [Unified.to Authentication API Documentation](https://unified.to/docs/auth)
- [Unified.to Blog: User Authentication Guide](https://unified.to/blog/use_unified_to_sign_in_your_users_into_your_application)
- [Unified.to Support](https://unified.to/contact) 