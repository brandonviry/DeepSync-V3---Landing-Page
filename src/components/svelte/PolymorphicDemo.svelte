<script>
  import { onMount } from 'svelte';
  import { fade, fly, scale } from 'svelte/transition';
  import { elasticOut } from 'svelte/easing';

  let currentMode = 'chat'; // 'chat', 'spreadsheet', 'globe'
  let messages = [];
  let isAnimating = false;
  let autoPlayEnabled = true;

  const scenarios = [
    {
      mode: 'chat',
      userMessage: 'Aide-moi à budgétiser mon voyage.',
      aiResponse: 'Ok.',
      nextMode: 'spreadsheet'
    },
    {
      mode: 'spreadsheet',
      userMessage: 'Montre-moi où c\'est.',
      aiResponse: 'Ici.',
      nextMode: 'globe'
    },
    {
      mode: 'globe',
      userMessage: 'Recommence la démo',
      aiResponse: 'Redémarrage...',
      nextMode: 'chat'
    }
  ];

  let currentScenarioIndex = 0;

  onMount(() => {
    if (autoPlayEnabled) {
      setTimeout(() => playScenario(), 1000);
    }
  });

  async function playScenario() {
    if (isAnimating) return;
    isAnimating = true;

    const scenario = scenarios[currentScenarioIndex];

    // Add user message
    messages = [...messages, { type: 'user', text: scenario.userMessage }];
    await sleep(1500);

    // Add AI response
    messages = [...messages, { type: 'ai', text: scenario.aiResponse }];
    await sleep(1000);

    // Morph to next mode
    currentMode = scenario.nextMode;
    messages = [];
    await sleep(3000);

    // Move to next scenario
    currentScenarioIndex = (currentScenarioIndex + 1) % scenarios.length;
    isAnimating = false;

    if (autoPlayEnabled) {
      setTimeout(() => playScenario(), 500);
    }
  }

  function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  function handleModeSwitch(mode) {
    if (!isAnimating) {
      currentMode = mode;
      messages = [];
      autoPlayEnabled = false;
    }
  }
</script>

<div class="polymorphic-demo w-full max-w-4xl mx-auto">
  <!-- Mode Selector -->
  <div class="flex justify-center gap-4 mb-6">
    <button
      on:click={() => handleModeSwitch('chat')}
      class="px-4 py-2 rounded-lg font-mono text-sm transition-all duration-300 {currentMode === 'chat' ? 'bg-gradient-to-r from-[#4B00FF] to-[#9333EA] text-white' : 'bg-white/5 text-gray-400 hover:bg-white/10'}"
    >
      💬 Chat
    </button>
    <button
      on:click={() => handleModeSwitch('spreadsheet')}
      class="px-4 py-2 rounded-lg font-mono text-sm transition-all duration-300 {currentMode === 'spreadsheet' ? 'bg-gradient-to-r from-[#4B00FF] to-[#9333EA] text-white' : 'bg-white/5 text-gray-400 hover:bg-white/10'}"
    >
      📊 Spreadsheet
    </button>
    <button
      on:click={() => handleModeSwitch('globe')}
      class="px-4 py-2 rounded-lg font-mono text-sm transition-all duration-300 {currentMode === 'globe' ? 'bg-gradient-to-r from-[#4B00FF] to-[#9333EA] text-white' : 'bg-white/5 text-gray-400 hover:bg-white/10'}"
    >
      🌍 Globe
    </button>
  </div>

  <!-- Morphing Interface Container -->
  <div class="interface-container relative w-full h-[500px] bg-white/5 backdrop-blur-lg rounded-2xl border border-white/10 overflow-hidden">
    {#if currentMode === 'chat'}
      <div
        class="chat-interface h-full flex flex-col p-6"
        in:fly={{ y: 50, duration: 600, easing: elasticOut }}
        out:scale={{ duration: 400 }}
      >
        <div class="flex-1 overflow-y-auto space-y-4">
          {#each messages as message}
            <div
              class="message {message.type === 'user' ? 'ml-auto' : 'mr-auto'} max-w-[70%]"
              in:fly={{ x: message.type === 'user' ? 50 : -50, duration: 400 }}
            >
              <div class="px-4 py-3 rounded-xl {message.type === 'user' ? 'bg-[#4B00FF] text-white' : 'bg-white/10 text-gray-200'}">
                <p class="text-sm">{message.text}</p>
              </div>
            </div>
          {/each}
        </div>
        <div class="mt-4 flex gap-2">
          <input
            type="text"
            placeholder="Type a message..."
            class="flex-1 px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-[#4B00FF]"
            disabled
          />
          <button class="px-6 py-3 bg-gradient-to-r from-[#4B00FF] to-[#9333EA] rounded-lg text-white font-semibold">
            Send
          </button>
        </div>
      </div>
    {:else if currentMode === 'spreadsheet'}
      <div
        class="spreadsheet-interface h-full p-6"
        in:fly={{ y: 50, duration: 600, easing: elasticOut }}
        out:scale={{ duration: 400 }}
      >
        <div class="mb-4 flex items-center gap-2">
          <span class="text-2xl">📊</span>
          <h3 class="text-xl font-heading font-bold text-white">Budget Voyage</h3>
        </div>
        <div class="grid grid-cols-4 gap-2 text-sm">
          <!-- Header -->
          <div class="bg-[#4B00FF]/20 p-2 rounded font-semibold text-[#4B00FF]">Item</div>
          <div class="bg-[#4B00FF]/20 p-2 rounded font-semibold text-[#4B00FF]">Coût</div>
          <div class="bg-[#4B00FF]/20 p-2 rounded font-semibold text-[#4B00FF]">Quantité</div>
          <div class="bg-[#4B00FF]/20 p-2 rounded font-semibold text-[#4B00FF]">Total</div>

          <!-- Rows -->
          <div class="bg-white/5 p-2 rounded text-white">Vol</div>
          <div class="bg-white/5 p-2 rounded text-white">450€</div>
          <div class="bg-white/5 p-2 rounded text-white">2</div>
          <div class="bg-white/5 p-2 rounded text-white font-bold">900€</div>

          <div class="bg-white/5 p-2 rounded text-white">Hôtel</div>
          <div class="bg-white/5 p-2 rounded text-white">120€</div>
          <div class="bg-white/5 p-2 rounded text-white">5</div>
          <div class="bg-white/5 p-2 rounded text-white font-bold">600€</div>

          <div class="bg-white/5 p-2 rounded text-white">Restaurant</div>
          <div class="bg-white/5 p-2 rounded text-white">30€</div>
          <div class="bg-white/5 p-2 rounded text-white">10</div>
          <div class="bg-white/5 p-2 rounded text-white font-bold">300€</div>

          <div class="bg-white/5 p-2 rounded text-white">Activités</div>
          <div class="bg-white/5 p-2 rounded text-white">50€</div>
          <div class="bg-white/5 p-2 rounded text-white">4</div>
          <div class="bg-white/5 p-2 rounded text-white font-bold">200€</div>

          <!-- Total -->
          <div class="col-span-3 bg-gradient-to-r from-[#4B00FF] to-[#9333EA] p-2 rounded font-bold text-white">
            TOTAL
          </div>
          <div class="bg-gradient-to-r from-[#4B00FF] to-[#9333EA] p-2 rounded font-bold text-white text-lg">
            2000€
          </div>
        </div>
      </div>
    {:else if currentMode === 'globe'}
      <div
        class="globe-interface h-full flex items-center justify-center relative"
        in:fly={{ y: 50, duration: 600, easing: elasticOut }}
        out:scale={{ duration: 400 }}
      >
        <div class="text-center">
          <div class="text-8xl mb-6 animate-spin-slow">🌍</div>
          <h3 class="text-2xl font-heading font-bold text-gradient-primary mb-2">
            Destinations
          </h3>
          <p class="text-gray-400 mb-6">Interactive 3D Globe Visualization</p>
          <div class="flex justify-center gap-4">
            <div class="glass-card px-4 py-2">
              <div class="text-2xl mb-1">📍</div>
              <p class="text-xs text-gray-400">Paris</p>
            </div>
            <div class="glass-card px-4 py-2">
              <div class="text-2xl mb-1">📍</div>
              <p class="text-xs text-gray-400">Tokyo</p>
            </div>
            <div class="glass-card px-4 py-2">
              <div class="text-2xl mb-1">📍</div>
              <p class="text-xs text-gray-400">New York</p>
            </div>
          </div>
        </div>
      </div>
    {/if}
  </div>

  <!-- Auto-play Toggle -->
  <div class="mt-6 text-center">
    <button
      on:click={() => { autoPlayEnabled = !autoPlayEnabled; if (autoPlayEnabled) playScenario(); }}
      class="px-4 py-2 bg-white/5 hover:bg-white/10 rounded-lg text-sm text-gray-400 transition-all"
    >
      {autoPlayEnabled ? '⏸ Pause Auto-play' : '▶️ Resume Auto-play'}
    </button>
  </div>
</div>

<style>
  .glass-card {
    background: rgba(255, 255, 255, 0.05);
    backdrop-filter: blur(10px);
    border: 1px solid rgba(255, 255, 255, 0.1);
    border-radius: 0.5rem;
    padding: 0.5rem 1rem;
  }

  .text-gradient-primary {
    background: linear-gradient(135deg, #4B00FF 0%, #9333EA 100%);
    -webkit-background-clip: text;
    background-clip: text;
    -webkit-text-fill-color: transparent;
  }

  @keyframes spin-slow {
    from {
      transform: rotate(0deg);
    }
    to {
      transform: rotate(360deg);
    }
  }

  .animate-spin-slow {
    animation: spin-slow 20s linear infinite;
  }
</style>
