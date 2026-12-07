<script lang="ts">
  import type { Snippet } from "svelte";

  interface Props {
    children?: Snippet;
    onClick?: () => void;
  }

  let { children, onClick }: Props = $props();
</script>

<button
  type="button"
  class="cursor-pointer bg-red px-3 py-2 rounded-full preset-3 text-white bg-[linear-gradient(rgba(0,0,0,0),rgba(0,0,0,0))] hover:bg-[linear-gradient(rgba(0,0,0,0.25),rgba(0,0,0,0.25))]"
  onclick={onClick}
>
  {#if children}{@render children()}{/if}
</button>
