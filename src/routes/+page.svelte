<script lang="ts">
  import AddToCart from "#lib/components/button/AddToCart.svelte";
  import EmptyCart from "../lib/assets/images/illustration-empty-cart.svg?component";
  import RemoveItem from "../lib/assets/images/icon-remove-item.svg?component";
  import CarbonNeutral from "../lib/assets/images/icon-carbon-neutral.svg?component";
  import {
    products,
    addToCart,
    removeToCart,
    calculateCart,
    removeAll,
    grandTotal,
    startNewOrder,
  } from "#lib/data/products.svelte.ts";
  import PrimaryButton from "#lib/components/button/PrimaryButton.svelte";
  import Modal from "#lib/components/Modal.svelte";
  import { formatCurrency } from "#lib/utils/formatCurrency.ts";

  let showModal = $state(false);
  const handleNewOrder = () => {
    showModal = false;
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
          <li class="flex flex-col gap-2">
            <div class="items-center flex flex-col">
              <picture>
                <source media="(min-width: 64rem)" srcset={item.imageDesktop} />
                <source media="(min-width: 48rem)" srcset={item.imageTablet} />
                <img
                  src={item.imageMobile}
                  alt={item.name}
                  class={`rounded-lg outline-2 -outline-offset-2 ${item.amount > 0 ? "outline-red" : "outline-transparent"}`}
                />
              </picture>
              <AddToCart
                amount={item.amount}
                className="-mt-2.75"
                onAddToCart={() => addToCart(item.id)}
                onRemoveToCart={() => removeToCart(item.id)}
              />
            </div>
            <div class="flex flex-col gap-0.5">
              <h2 class="preset-4 text-rose-500">{item.category}</h2>
              <p class="preset-3 text-rose-900">{item.name}</p>
              <p class="preset-3 text-red">
                {formatCurrency.format(item.price)}
              </p>
            </div>
          </li>
        {/each}
      </ul>
    </main>
  </div>
  <footer class="bg-white p-3 rounded-xl lg:h-fit lg:flex-1/3 lg:max-w-48">
    <form class="flex flex-col gap-3">
      <h3 class="preset-2 text-red">Your Cart ({calculateCart()})</h3>
      {#if calculateCart() === 0}
        <div class="flex flex-col items-center gap-2 py-2 text-center">
          <EmptyCart />
          <p class="preset-4 font-semibold text-rose-500">
            Your added items will appear here
          </p>
        </div>
      {:else}
        <ul class="flex flex-col gap-2">
          {#each products.filter((item) => item.amount > 0) as item (item.id)}
            <li class="flex flex-col gap-2 group">
              <div class="flex items-center justify-between w-full">
                <div class="flex flex-col gap-1 preset-4">
                  <h3 class="font-semibold">{item.name}</h3>
                  <p class="flex gap-1">
                    <span class="font-semibold text-red min-w-[1.3125rem]">
                      {item.amount}x
                    </span>
                    <span class="text-rose-500">
                      @ {formatCurrency.format(item.price)}
                    </span>
                    <span class="text-rose-500 font-semibold">
                      {formatCurrency.format(item.price * item.amount)}
                    </span>
                  </p>
                </div>
                <button
                  type="button"
                  aria-label="remove item"
                  class="cursor-pointer text-rose-400 hover:text-rose-900 transition-colors"
                  onclick={() => removeAll(item.id)}
                >
                  <RemoveItem />
                </button>
              </div>
              <hr class="h-px w-full border-rose-100 group-last:hidden" />
            </li>
          {/each}
        </ul>
        <hr class="h-px w-full border-rose-100" />
        <p class="flex justify-between items-center text-rose-900 preset-4">
          Order Total <span class="preset-2">
            {formatCurrency.format(grandTotal())}
          </span>
        </p>
        <div
          class="flex items-center gap-1 p-2 rounded-lg bg-rose-50 justify-center"
        >
          <CarbonNeutral />
          <p class="preset-4 text-rose-900">
            This is a <b class="font-semibold">carbon-neutral</b> delivery
          </p>
        </div>
        <PrimaryButton onClick={() => (showModal = true)}>
          Confirm Order
        </PrimaryButton>
      {/if}
    </form>
  </footer>
</div>

<style lang="postcss">
  @reference "./layout.css";
  :global(body) {
    @apply bg-rose-50;
  }
</style>
