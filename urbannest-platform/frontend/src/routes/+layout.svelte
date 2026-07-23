<script>
  import { onMount } from 'svelte';

  let user = null;

  onMount(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      user = JSON.parse(storedUser);
    }
  });

  function logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    user = null;
    window.location.href = '/login';
  }
</script>

<nav class="navbar">
  <a href="/" class="brand">🏡 UrbanNest</a>
  <div class="nav-links">
    <a href="/">Listings</a>
    {#if user}
      <span class="user-badge">👤 {user.name} ({user.role})</span>
      <button class="btn-logout" on:click={logout}>Logout</button>
    {:else}
      <a href="/login" class="btn-login">Login / Register</a>
    {/if}
  </div>
</nav>

<slot />

<style>
  :global(body) {
    font-family: system-ui, -apple-system, sans-serif;
    background-color: #f4f6f8;
    margin: 0;
    padding: 0;
  }
  .navbar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    background-color: #1e293b;
    padding: 1rem 2rem;
    color: white;
  }
  .brand {
    font-size: 1.25rem;
    font-weight: bold;
    color: white;
    text-decoration: none;
  }
  .nav-links {
    display: flex;
    gap: 1rem;
    align-items: center;
  }
  .nav-links a {
    color: white;
    text-decoration: none;
  }
  .user-badge {
    background-color: #334155;
    padding: 0.25rem 0.75rem;
    border-radius: 12px;
    font-size: 0.875rem;
  }
  .btn-login {
    background-color: #2563eb;
    padding: 0.5rem 1rem;
    border-radius: 4px;
  }
  .btn-logout {
    background: #ef4444;
    color: white;
    border: none;
    padding: 0.5rem 0.75rem;
    border-radius: 4px;
    cursor: pointer;
  }
</style>