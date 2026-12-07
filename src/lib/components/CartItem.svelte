<script lang="ts">
  import {
    calculateCart,
    cartItems,
    grandTotal,
    removeAll,
  } from "#lib/data/products.svelte.ts";
  import EmptyCart from "#lib/assets/images/illustration-empty-cart.svg?component";
  import autoAnimate, { type AnimationController } from "@formkit/auto-animate";
  import { formatCurrency } from "#lib/utils/formatCurrency.ts";
  import RemoveItem from "#lib/assets/images/icon-remove-item.svg?component";
  import CarbonNeutral from "#lib/assets/images/icon-carbon-neutral.svg?component";
  import PrimaryButton from "./button/PrimaryButton.svelte";
  import { tick } from "svelte";
  import { prefersReducedMotion } from "svelte/motion";

  interface Props {
    onClick: () => void;
  }

  let { onClick }: Props = $props();

  let listEl: HTMLUListElement | undefined = $state();
  let controller: AnimationController | undefined;
  let cartHeading = $state<HTMLHeadingElement | undefined>();

  async function handleRemove(id: number) {
    const items = cartItems();
    const index = items.findIndex((i) => i.id === id);
    const target = items[index + 1] ?? items[index - 1];

    removeAll(id);
    await tick();

    if (target) {
      document
        .querySelector<HTMLButtonElement>(`[data-remove-id="${target.id}"]`)
        ?.focus();
    } else {
      cartHeading?.focus();
    }
  }

  let prevCount = calculateCart();

  $effect(() => {
    if (!listEl) controller = undefined;
    if (listEl && !controller) {
      controller = autoAnimate(listEl);
    }
    if (prefersReducedMotion.current) {
      controller?.disable();
    } else {
      controller?.enable();
    }
    const count = calculateCart();
    if (
      prevCount > 0 &&
      count === 0 &&
      document.activeElement === document.body
    ) {
      cartHeading?.focus();
    }
  });
</script>

<form onsubmit={(e) => e.preventDefault()} class="flex flex-col gap-3">
  <h3
    class="preset-2 text-red"
    tabindex="-1"
    bind:this={cartHeading}
    aria-live="polite"
  >
    Your Cart ({calculateCart()})
  </h3>
  {#if calculateCart() === 0}
    <div class="flex flex-col items-center gap-2 py-2 text-center">
      <EmptyCart aria-hidden="true" />
      <p class="preset-4 font-semibold text-rose-500">
        Your added items will appear here
      </p>
    </div>
  {:else}
    <ul bind:this={listEl} class="flex flex-col gap-2">
      {#each cartItems() as item (item.id)}
        <li class="flex flex-col gap-2 group">
          <div class="flex items-center justify-between w-full">
            <div class="flex flex-col gap-1 preset-4">
              <p class="font-semibold">{item.name}</p>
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
              aria-label={`remove ${item.name}`}
              class="cursor-pointer text-rose-400 hover:text-rose-900 transition-colors"
              onclick={() => handleRemove(item.id)}
              data-remove-id={item.id}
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
      <CarbonNeutral aria-hidden="true" />
      <p class="preset-4 text-rose-900">
        This is a <b class="font-semibold">carbon-neutral</b> delivery
      </p>
    </div>
    <PrimaryButton {onClick}>Confirm Order</PrimaryButton>
  {/if}
</form>
