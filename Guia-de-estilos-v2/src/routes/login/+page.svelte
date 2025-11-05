<script lang="ts">
  import { onMount } from 'svelte';
  let username = '';
  let password = '';

  // Si ya hay cookie de auth, intentar volver al home
  onMount(() => {
    // No podemos leer cookies httpOnly desde el cliente, se confía en el hook.
  });

  const doLogin = async () => {
    try {
      const res = await fetch('/auth', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ username, password })
      });
      if (res.ok) {
        location.href = '/';
      } else {
        alert('Credenciales inválidas');
      }
    } catch (e) {
      alert('Error de red');
    }
  };
</script>

<div class="min-h-screen flex items-center justify-center bg-gray-50 p-6">
  <div class="w-full max-w-sm bg-white rounded-lg shadow p-6 space-y-4">
    <h1 class="text-lg font-semibold text-gray-900">Acceso restringido</h1>
    <div class="space-y-2">
      <label for="user" class="block text-sm text-gray-700">Usuario</label>
      <input id="user" class="w-full border rounded px-3 py-2" bind:value={username} />
    </div>
    <div class="space-y-2">
      <label for="pass" class="block text-sm text-gray-700">Contraseña</label>
      <input id="pass" type="password" class="w-full border rounded px-3 py-2" bind:value={password} />
    </div>
    <button onclick={doLogin} class="w-full bg-red-600 hover:bg-red-700 text-white rounded py-2 font-medium cursor-pointer">Ingresar</button>
    <p class="text-xs text-gray-500">Este sitio está protegido. Solicita acceso si no tenés credenciales.</p>
  </div>
  
  <style>
    .border { border-color: #e5e7eb; }
  </style>
</div>


