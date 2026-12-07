<script lang="ts">
  import OrderConfirmed from "#lib/assets/images/icon-order-confirmed.svg?component";
  import { grandTotal, cartItems } from "#lib/data/products.svelte.ts";
  import { formatCurrency } from "#lib/utils/formatCurrency.ts";
  import PrimaryButton from "#lib/components/button/PrimaryButton.svelte";
  import { fly } from "svelte/transition";
  import { prefersReducedMotion } from "svelte/motion";
  import { tick } from "svelte";

  interface Props {
    open?: boolean;
    onClick?: () => void;
  }

  let backdropOn = $state(false);
  let { open = $bindable(false), onClick }: Props = $props();
  let dialog: HTMLDialogElement | undefined = $state();
  $effect(() => {
    if (!dialog) return;

    if (open && !dialog.open) {
      backdropOn = true;
      dialog.showModal();
    }
  });

  async function handleClick() {
    backdropOn = false;
    await tick();
    open = false;
  }
</script>

{#if open}
  <dialog
    in:fly={{ y: prefersReducedMotion.current ? 0 : 20, duration: 250 }}
    out:fly={{ y: prefersReducedMotion.current ? 0 : 20, duration: 250 }}
    onoutroend={() => {
      dialog?.close();
      onClick?.();
      backdropOn = false;
    }}
    oncancel={(event) => {
      event.preventDefault();
      void handleClick();
    }}
    bind:this={dialog}
    class={`bg-white px-3 pb-3 py-5 rounded-t-xl w-screen max-h-[calc(100dvh-4rem)] max-w-none fixed inset-auto bottom-0 text-rose-900 starting:open:backdrop:bg-black/0 backdrop:transition-all backdrop:duration-250 md:min-w-86 md:max-w-fit md:bottom-1/2 md:translate-y-1/2 md:right-1/2 md:translate-x-1/2 md:rounded-xl lg:min-w-72.75 md:p-5 ${backdropOn ? "backdrop:bg-black/50" : "backdrop:bg-transparent"}`}
    aria-labelledby="order-confirmed-title"
  >
    <div class="flex flex-col gap-4">
      <div class="flex flex-col gap-3">
        <OrderConfirmed />
        <div class="flex flex-col gap-1">
          <h2 id="order-confirmed-title" class="preset-1">Order Confirmed</h2>
          <p class="text-rose-500 font-red-hat-text">
            We hope you enjoy your food!
          </p>
        </div>
        <div class="flex flex-col gap-3 p-3 rounded-lg bg-rose-50">
          <ul class="flex flex-col gap-2">
            {#each cartItems() as item (item.id)}
              <li class="flex flex-col items-center gap-2 group">
                <div class="flex items-center gap-1 w-full">
                  <div class="flex-1 flex gap-2 items-center">
                    <img
                      src={item.imageThumbnail}
                      alt=""
                      class="rounded-sm size-6"
                    />
                    <div class="flex line-clamp-1 flex-col gap-1 preset-4">
                      <p class="font-semibold truncate">
                        {item.name}
                      </p>
                      <p class="flex gap-1 text-rose-500">
                        <span class="font-semibold text-red min-w-[1.3125rem]">
                          {item.amount}x
                        </span>
                        @ {formatCurrency.format(item.price)}
                      </p>
                    </div>
                  </div>
                  <p class="preset-3">
                    {formatCurrency.format(item.price * item.amount)}
                  </p>
                </div>
                <hr class="h-px w-full border-rose-100 group-last:hidden" />
              </li>
            {/each}
          </ul>
          <hr class="h-px w-full border-rose-100 group-last:hidden" />
          <p class="flex justify-between items-center preset-4">
            Order Total <span class="preset-2">
              {formatCurrency.format(grandTotal())}
            </span>
          </p>
        </div>
      </div>
      <PrimaryButton onClick={() => handleClick()}>
        Start New Order
      </PrimaryButton>
    </div>
  </dialog>
{/if}
