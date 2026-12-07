<script lang="ts">
  import AddToCart from "#lib/components/button/AddToCart.svelte";
  import EmptyCart from "../lib/assets/images/illustration-empty-cart.svg?component";
  import { products } from "#lib/data/products.svelte.ts";

  const formatCurrency = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  });
</script>

<div class="flex flex-col gap-1 p-3">
  <div class="flex flex-col gap-4">
    <header>
      <h1 class="preset-1 text-rose-900">Desserts</h1>
    </header>
    <main class="flex flex-col gap-3">
      {#each products as item (item.id)}
        <section class="flex flex-col gap-2">
          <div class="items-center flex flex-col">
            <img src={item.imageMobile} alt="" class="rounded-lg" />
            <AddToCart amount={0} className="-mt-2.75" />
          </div>
          <div class="flex flex-col gap-0.5">
            <h2 class="preset-4 text-rose-500">{item.category}</h2>
            <p class="preset-3 text-rose-900">{item.name}</p>
            <p class="preset-3 text-red">{formatCurrency.format(item.price)}</p>
          </div>
        </section>
      {/each}
    </main>
    <footer class="bg-white p-3 rounded-xl">
      <form class="flex flex-col gap-3">
        <h3 class="preset-2 text-red">Your Cart (0)</h3>
        <div class="flex flex-col items-center gap-2 py-2 text-center">
          <EmptyCart />
          <p class="preset-4 font-semibold text-rose-500">
            Your added items will appear here
          </p>
        </div>
      </form>
    </footer>
  </div>
</div>

<style lang="postcss">
  @reference "./layout.css";
  :global(body) {
    @apply bg-rose-50;
  }
</style>
