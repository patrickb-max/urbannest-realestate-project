<script>
  import { onMount } from 'svelte';

  let properties = [];
  let loading = true;
  let error = '';

  // Form states for inquiry modal/submission
  let selectedPropertyId = null;
  let buyerName = '';
  let buyerEmail = '';
  let message = '';
  let inquirySuccess = '';

  // Helper to dynamically handle Codespaces ports vs local dev
  function getServiceUrl(port) {
    if (typeof window === 'undefined') return `http://localhost:${port}`;
    const origin = window.location.origin;
    if (origin.includes('.app.github.dev')) {
      return origin.replace(/-[0-9]+\.app\.github\.dev/, `-${port}.app.github.dev`);
    }
    return `http://localhost:${port}`;
  }

  // Fetch properties from Property Service (Port 4002)
  async function fetchProperties() {
    try {
      const res = await fetch(`${getServiceUrl(4002)}/api/properties`);
      const data = await res.json();
      if (data.success) {
        properties = data.data;
      } else {
        error = 'Failed to load properties';
      }
    } catch (err) {
      error = 'Could not connect to Property Service (Port 4002)';
    } finally {
      loading = false;
    }
  }

  // Submit inquiry to Inquiry Service (Port 4003)
  async function submitInquiry(propertyId) {
    inquirySuccess = '';
    try {
      const res = await fetch(`${getServiceUrl(4003)}/api/inquiries`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ propertyId, buyerName, buyerEmail, message })
      });
      const data = await res.json();
      if (data.success) {
        inquirySuccess = 'Inquiry sent successfully to the agent! 🚀';
        buyerName = '';
        buyerEmail = '';
        message = '';
        selectedPropertyId = null;
      } else {
        alert(data.message || 'Failed to submit inquiry');
      }
    } catch (err) {
      alert('Error connecting to Inquiry Service');
    }
  }

  onMount(() => {
    fetchProperties();
  });
</script>

<main class="container">
  <header>
    <h1>🏡 UrbanNest Real Estate</h1>
    <p>Find your dream home or get in touch with our top agents</p>
  </header>

  {#if inquirySuccess}
    <div class="alert success">{inquirySuccess}</div>
  {/if}

  {#if loading}
    <p>Loading properties...</p>
  {:else if error}
    <div class="alert error">{error}</div>
  {:else if properties.length === 0}
    <p>No property listings found yet. Add some via the Property API!</p>
  {:else}
    <div class="grid">
      {#each properties as property}
        <div class="card">
          <h2>{property.title}</h2>
          <p class="price">${property.price.toLocaleString()}</p>
          <p class="location">📍 {property.location}</p>
          <p class="desc">{property.description || 'Spacious real estate opportunity.'}</p>
          
          <button on:click={() => selectedPropertyId = property._id}>
            📩 Contact Agent
          </button>

          {#if selectedPropertyId === property._id}
            <div class="inquiry-form">
              <h3>Send Inquiry</h3>
              <input type="text" bind:value={buyerName} placeholder="Your Name" required />
              <input type="email" bind:value={buyerEmail} placeholder="Your Email" required />
              <textarea bind:value={message} placeholder="I am interested in this property..." required></textarea>
              <div class="form-actions">
                <button on:click={() => submitInquiry(property._id)}>Send</button>
                <button class="cancel" on:click={() => selectedPropertyId = null}>Cancel</button>
              </div>
            </div>
          {/if}
        </div>
      {/each}
    </div>
  {/if}
</main>

<style>
  .container {
    max-width: 1000px;
    margin: 0 auto;
    padding: 2rem;
  }
  header {
    text-align: center;
    margin-bottom: 2rem;
  }
  .grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: 1.5rem;
  }
  .card {
    background: white;
    padding: 1.5rem;
    border-radius: 8px;
    box-shadow: 0 4px 6px rgba(0,0,0,0.05);
  }
  .price {
    font-size: 1.25rem;
    font-weight: bold;
    color: #2b8a3e;
  }
  button {
    background-color: #2563eb;
    color: white;
    border: none;
    padding: 0.5rem 1rem;
    border-radius: 4px;
    cursor: pointer;
    font-weight: 500;
  }
  button:hover { background-color: #1d4ed8; }
  .cancel { background-color: #6b7280; }
  .cancel:hover { background-color: #4b5563; }
  .inquiry-form {
    margin-top: 1rem;
    padding-top: 1rem;
    border-top: 1px solid #eee;
  }
  input, textarea {
    width: 100%;
    margin-bottom: 0.5rem;
    padding: 0.5rem;
    box-sizing: border-box;
    border: 1px solid #ccc;
    border-radius: 4px;
  }
  .form-actions { display: flex; gap: 0.5rem; }
  .alert {
    padding: 1rem;
    border-radius: 4px;
    margin-bottom: 1rem;
  }
  .success { background-color: #dcfce7; color: #166534; }
  .error { background-color: #fee2e2; color: #991b1b; }
</style>