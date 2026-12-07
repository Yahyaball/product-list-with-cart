<script lang="ts">
  import "./layout.css";
  import favicon from "#lib/assets/favicon.svg?url";
  import type { LayoutProps } from "./$types";

  let { children }: LayoutProps = $props();
</script>

<svelte:head>
  <link rel="icon" href={favicon} />
  <title>Product list with cart</title>
</svelte:head>

{@render children()}
