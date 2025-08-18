# Supabase Setup Instructions

## 1. Create a Supabase Project

1. Go to [Supabase](https://supabase.com/) and sign up or log in to your account.
2. Click on "New Project" to create a new Supabase project.
3. Choose a name for your project (e.g., "TraitView").
4. Select a region close to you.
5. Set a database password and save it securely.
6. Click "Create Project" and wait for the project to be provisioned.

## 2. Get Connection Details

Once your project is created, you'll need to get the connection details:

1. In your Supabase project dashboard, click on "Settings" in the left sidebar.
2. Go to "Database" settings.
3. Find the "Connection info" section.
4. Copy the "Connection string" - this will be used for the `DATABASE_URL` environment variable.

## 3. Configure Environment Variables

Update your `.env` file with the following variables:

```
DATABASE_URL=your_supabase_connection_string
SUPABASE_URL=your_supabase_project_url
SUPABASE_ANON_KEY=your_supabase_anon_key
```

Replace `your_supabase_connection_string`, `your_supabase_project_url`, and `your_supabase_anon_key` with the actual values from your Supabase project.

## 4. Install Supabase Client

To install the Supabase client for the frontend, run:

```bash
npm install @supabase/supabase-js
```

After completing these steps, you'll be ready to update your database connection code to use Supabase.