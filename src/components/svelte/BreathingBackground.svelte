<script>
  import { onMount } from 'svelte';

  let mouseX = 0;
  let mouseY = 0;

  function handleMouseMove(event) {
    mouseX = event.clientX / window.innerWidth;
    mouseY = event.clientY / window.innerHeight;
  }

  onMount(() => {
    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  });
</script>

<div class="breathing-bg fixed inset-0 -z-10 overflow-hidden pointer-events-none">
  <!-- Gradient Mesh that follows mouse -->
  <div
    class="glow-orb glow-orb-1"
    style="
      transform: translate(
        calc(-50% + {mouseX * 100}px),
        calc(-50% + {mouseY * 100}px)
      );
    "
  />
  <div class="glow-orb glow-orb-2" />
  <div class="glow-orb glow-orb-3" />

  <!-- Animated grid -->
  <div class="grid-pattern" />
</div>

<style>
  .breathing-bg {
    background: linear-gradient(180deg, #050505 0%, #0a0a0f 50%, #050505 100%);
  }

  .glow-orb {
    position: absolute;
    border-radius: 50%;
    filter: blur(80px);
    opacity: 0.3;
    animation: pulse 8s ease-in-out infinite;
  }

  .glow-orb-1 {
    width: 600px;
    height: 600px;
    background: radial-gradient(circle, #4B00FF 0%, transparent 70%);
    top: 20%;
    left: 30%;
    animation-delay: 0s;
  }

  .glow-orb-2 {
    width: 500px;
    height: 500px;
    background: radial-gradient(circle, #9333EA 0%, transparent 70%);
    top: 60%;
    right: 20%;
    animation-delay: 2s;
  }

  .glow-orb-3 {
    width: 400px;
    height: 400px;
    background: radial-gradient(circle, #22D3EE 0%, transparent 70%);
    bottom: 10%;
    left: 10%;
    animation-delay: 4s;
  }

  .grid-pattern {
    position: absolute;
    inset: 0;
    background-image:
      linear-gradient(rgba(75, 0, 255, 0.05) 1px, transparent 1px),
      linear-gradient(90deg, rgba(75, 0, 255, 0.05) 1px, transparent 1px);
    background-size: 50px 50px;
    mask-image: radial-gradient(ellipse at center, black 0%, transparent 70%);
    -webkit-mask-image: radial-gradient(ellipse at center, black 0%, transparent 70%);
  }

  @keyframes pulse {
    0%, 100% {
      transform: scale(1);
      opacity: 0.3;
    }
    50% {
      transform: scale(1.1);
      opacity: 0.5;
    }
  }
</style>
