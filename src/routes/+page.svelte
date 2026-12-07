<script lang="ts">
  import {
    products,
    addToCart,
    removeToCart,
    startNewOrder,
  } from "#lib/data/products.svelte.ts";
  import Modal from "#lib/components/Modal.svelte";
  import CartItem from "#lib/components/CartItem.svelte";
  import ProductCard from "#lib/components/ProductCard.svelte";

  let showModal = $state(false);
  const handleNewOrder = () => {
    startNewOrder();
  };
</script>

<Modal bind:open={showModal} onClick={() => handleNewOrder()} />
<div
  class="flex flex-col gap-4 p-[clamp(1.5rem,0.546rem+4.071vw,2.5rem)] lg:px-5 lg:py-11 lg:flex-row lg:justify-center"
>
  <div class="flex flex-col gap-4 lg:flex-2/3 lg:max-w-100">
    <header>
      <h1 class="preset-1 text-rose-900">Desserts</h1>
    </header>
    <main>
      <ul class="grid grid-cols-1 gap-3 md:grid-cols-3 md:gap-x-3 md:gap-y-4">
        {#each products as item (item.id)}
          <ProductCard
            id={item.id}
            imageMobile={item.imageMobile}
            imageTablet={item.imageTablet}
            imageDesktop={item.imageDesktop}
            category={item.category}
            name={item.name}
            amount={item.amount}
            price={item.price}
            onAddToCart={() => addToCart(item.id)}
            onRemoveToCart={() => removeToCart(item.id)}
          />
        {/each}
      </ul>
    </main>
  </div>
  <footer class="bg-white p-3 rounded-xl lg:h-fit lg:flex-1/3 lg:max-w-48">
    <CartItem onClick={() => (showModal = true)} />
  </footer>
</div>

<style lang="postcss">
  @reference "./layout.css";
  :global(body) {
    @apply bg-rose-50;
  }
</style>
