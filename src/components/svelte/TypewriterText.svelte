<script>
  import { onMount } from 'svelte';

  export let texts = ['Sync.', 'Adapt.', 'Transform.'];
  export let typingSpeed = 100;
  export let deletingSpeed = 50;
  export let delayBetweenTexts = 2000;

  let displayText = '';
  let currentIndex = 0;
  let isDeleting = false;

  onMount(() => {
    typeText();
  });

  function typeText() {
    const currentFullText = texts[currentIndex];

    if (!isDeleting) {
      // Typing
      if (displayText.length < currentFullText.length) {
        displayText = currentFullText.substring(0, displayText.length + 1);
        setTimeout(typeText, typingSpeed);
      } else {
        // Wait before deleting
        setTimeout(() => {
          isDeleting = true;
          typeText();
        }, delayBetweenTexts);
      }
    } else {
      // Deleting
      if (displayText.length > 0) {
        displayText = currentFullText.substring(0, displayText.length - 1);
        setTimeout(typeText, deletingSpeed);
      } else {
        // Move to next text
        isDeleting = false;
        currentIndex = (currentIndex + 1) % texts.length;
        setTimeout(typeText, 500);
      }
    }
  }
</script>

<span class="typewriter-text text-gradient-accent font-bold">
  {displayText}<span class="cursor">|</span>
</span>

<style>
  .text-gradient-accent {
    background: linear-gradient(135deg, #FF6B4C 0%, #EC4899 100%);
    -webkit-background-clip: text;
    background-clip: text;
    -webkit-text-fill-color: transparent;
  }

  .cursor {
    animation: blink 1s step-end infinite;
    color: #FF6B4C;
    -webkit-text-fill-color: #FF6B4C;
  }

  @keyframes blink {
    0%, 50% {
      opacity: 1;
    }
    51%, 100% {
      opacity: 0;
    }
  }
</style>
