# Environment Variables

## Required Variables

### Authentication
```
NEXTAUTH_SECRET=<a-secure-32-character-string>
NEXTAUTH_URL=http://localhost:3000
```

### Database
```
DATABASE_PATH=./data/students.db
```

## Generating Secure Secrets

### Using OpenSSL (Recommended)
```bash
openssl rand -base64 32
```

### Using Node.js
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

## Local Development (.env.local)

```env
# NextAuth Configuration
NEXTAUTH_SECRET=your-generated-secret-here
NEXTAUTH_URL=http://localhost:3000

# Database
DATABASE_PATH=./data/students.db
```

## Production on Vercel

Set these in Vercel Dashboard → Project Settings → Environment Variables:

```env
# Generate a new secure secret
NEXTAUTH_SECRET=<new-32-char-secret>

# Your Vercel deployment URL
NEXTAUTH_URL=https://your-project-name.vercel.app

# For serverless compatibility
DATABASE_PATH=/tmp/students.db
```

## Important Notes

1. **NEXTAUTH_SECRET**: 
   - Minimum 32 characters
   - Generate a new one for production
   - Never share or commit to repository

2. **NEXTAUTH_URL**:
   - Must match your deployment URL
   - Include protocol (http:// or https://)
   - No trailing slash

3. **DATABASE_PATH**:
   - Local: `./data/students.db`
   - Vercel: `/tmp/students.db` (ephemeral)
   - Production: Use external database

## Security Best Practices

1. ✅ Generate unique secrets for each environment
2. ✅ Use environment variables, never hardcode secrets
3. ✅ Keep .env.local in .gitignore
4. ✅ Rotate secrets regularly
5. ✅ Use HTTPS in production
6. ✅ Enable CSRF protection (built-in)
7. ✅ Hash passwords (bcryptjs)
