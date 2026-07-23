<script>
  import { onMount } from 'svelte';
  import { goto } from '$app/navigation';

  let isLogin = true;
  let name = '';
  let email = '';
  let password = '';
  let role = 'buyer';
  let message = '';
  let error = '';
  let isMounted = false;

  onMount(() => {
    isMounted = true;
  });

  async function handleSubmit() {
    message = '';
    error = '';

    const endpoint = isLogin ? '/api/users/login' : '/api/users/register';

    const payload = isLogin 
      ? { email, password } 
      : { name, email, password, role };

    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      const data = await res.json();

      if (data.success) {
        if (isLogin) {
          if (isMounted) {
            if (data.token) localStorage.setItem('token', data.token);
            if (data.user) localStorage.setItem('user', JSON.stringify(data.user));
          }

          message = `Logged in successfully! Welcome ${data.user?.name || ''}.`;
          
          setTimeout(() => {
            goto('/');
          }, 800);
        } else {
          message = 'Account created successfully! Switching to login...';
          setTimeout(() => {
            isLogin = true;
            message = '';
          }, 1000);
        }
      } else {
        error = data.message || 'Action failed';
      }
    } catch (err) {
      console.error('Submit Error:', err);
      error = 'Could not connect to User Auth Service';
    }
  }

  function toggleMode(targetState) {
    isLogin = targetState;
    message = '';
    error = '';
  }
</script>

<div class="auth-container">
  <div class="auth-card">
    <h2>{isLogin ? '🔑 Login to UrbanNest' : '📝 Register New Account'}</h2>

    {#if message}
      <div class="alert success">{message}</div>
    {/if}

    {#if error}
      <div class="alert error">{error}</div>
    {/if}

    <form on:submit|preventDefault={handleSubmit}>
      {#if !isLogin}
        <div class="form-group">
          <label for="name">Full Name</label>
          <input type="text" id="name" bind:value={name} placeholder="Jane Doe" required />
        </div>

        <div class="form-group">
          <label for="role">Account Type</label>
          <select id="role" bind:value={role}>
            <option value="buyer">Buyer</option>
            <option value="agent">Real Estate Agent</option>
          </select>
        </div>
      {/if}

      <div class="form-group">
        <label for="email">Email Address</label>
        <input type="email" id="email" bind:value={email} placeholder="jane@example.com" required />
      </div>

      <div class="form-group">
        <label for="password">Password</label>
        <input type="password" id="password" bind:value={password} placeholder="••••••••" required />
      </div>

      <button type="submit" class="btn-primary">
        {isLogin ? 'Login' : 'Create Account'}
      </button>
    </form>

    <div class="toggle">
      {#if isLogin}
        <p>Don't have an account? <button type="button" class="btn-link" on:click={() => toggleMode(false)}>Register</button></p>
      {:else}
        <p>Already have an account? <button type="button" class="btn-link" on:click={() => toggleMode(true)}>Login</button></p>
      {/if}
    </div>
  </div>
</div>

<style>
  .auth-container {
    display: flex;
    justify-content: center;
    align-items: center;
    min-height: 80vh;
    padding: 1rem;
  }
  .auth-card {
    background: white;
    padding: 2rem;
    border-radius: 8px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
    width: 100%;
    max-width: 400px;
  }
  h2 { margin-top: 0; text-align: center; }
  .form-group { margin-bottom: 1rem; }
  label { display: block; margin-bottom: 0.25rem; font-weight: 500; }
  input, select {
    width: 100%;
    padding: 0.5rem;
    box-sizing: border-box;
    border: 1px solid #ccc;
    border-radius: 4px;
  }
  .btn-primary {
    width: 100%;
    background-color: #2563eb;
    color: white;
    border: none;
    padding: 0.75rem;
    border-radius: 4px;
    font-weight: bold;
    cursor: pointer;
  }
  .btn-primary:hover { background-color: #1d4ed8; }
  .toggle { text-align: center; margin-top: 1rem; }
  .btn-link {
    background: none;
    border: none;
    color: #2563eb;
    text-decoration: underline;
    cursor: pointer;
    padding: 0;
  }
  .alert {
    padding: 0.75rem;
    border-radius: 4px;
    margin-bottom: 1rem;
    font-size: 0.9rem;
  }
  .success { background-color: #dcfce7; color: #166534; }
  .error { background-color: #fee2e2; color: #991b1b; }
</style>