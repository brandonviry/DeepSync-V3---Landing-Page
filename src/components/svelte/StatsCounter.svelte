<script>
  import { onMount } from 'svelte';
  import { tweened } from 'svelte/motion';
  import { cubicOut } from 'svelte/easing';

  export let stats = [
    { label: 'Latency', value: 0, suffix: 'ms', prefix: '' },
    { label: 'Accuracy', value: 99.9, suffix: '%', prefix: '' },
    { label: 'Uptime', value: 100, suffix: '%', prefix: '' },
  ];

  let isVisible = false;

  // Create individual tweened stores as separate variables
  const counter0 = tweened(0, { duration: 2000, easing: cubicOut });
  const counter1 = tweened(0, { duration: 2000, easing: cubicOut });
  const counter2 = tweened(0, { duration: 2000, easing: cubicOut });

  const counters = [counter0, counter1, counter2];

  onMount(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !isVisible) {
          isVisible = true;
          counters.forEach((counter, i) => {
            if (stats[i]) {
              counter.set(stats[i].value);
            }
          });
        }
      },
      { threshold: 0.5 }
    );

    const element = document.querySelector('.stats-container');
    if (element) {
      observer.observe(element);
    }

    return () => observer.disconnect();
  });
</script>

<div class="stats-container grid grid-cols-1 md:grid-cols-3 gap-8">
  <div class="stat-card glass-card p-6 text-center hover:scale-105 transition-transform duration-300">
    <div class="text-4xl md:text-5xl font-heading font-bold text-gradient-primary mb-2">
      {stats[0].prefix}{Math.round($counter0)}{stats[0].suffix}
    </div>
    <div class="text-sm text-medium-gray uppercase tracking-wider">
      {stats[0].label}
    </div>
  </div>

  <div class="stat-card glass-card p-6 text-center hover:scale-105 transition-transform duration-300">
    <div class="text-4xl md:text-5xl font-heading font-bold text-gradient-primary mb-2">
      {stats[1].prefix}{Math.round($counter1)}{stats[1].suffix}
    </div>
    <div class="text-sm text-medium-gray uppercase tracking-wider">
      {stats[1].label}
    </div>
  </div>

  <div class="stat-card glass-card p-6 text-center hover:scale-105 transition-transform duration-300">
    <div class="text-4xl md:text-5xl font-heading font-bold text-gradient-primary mb-2">
      {stats[2].prefix}{Math.round($counter2)}{stats[2].suffix}
    </div>
    <div class="text-sm text-medium-gray uppercase tracking-wider">
      {stats[2].label}
    </div>
  </div>
</div>

<style>
  .glass-card {
    background: rgba(255, 255, 255, 0.05);
    backdrop-filter: blur(10px);
    border: 1px solid rgba(255, 255, 255, 0.1);
    border-radius: 1rem;
  }

  .text-gradient-primary {
    background: linear-gradient(135deg, #4B00FF 0%, #9333EA 100%);
    -webkit-background-clip: text;
    background-clip: text;
    -webkit-text-fill-color: transparent;
  }

  .text-medium-gray {
    color: #71717A;
  }
</style>
