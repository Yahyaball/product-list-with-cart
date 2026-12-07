<script lang="ts">
  import AddToCartIcon from "#lib/assets/images/icon-add-to-cart.svg?component";
  import Decrement from "#lib/assets/images/icon-decrement-default.svg?component";
  import DecrementHover from "#lib/assets/images/icon-decrement-hover.svg?component";
  import Increment from "#lib/assets/images/icon-increment-default.svg?component";
  import IncrementHover from "#lib/assets/images/icon-increment-hover.svg?component";

  interface Props {
    id: number;
    amount?: number;
    className?: string;
    onAddToCart?: () => void;
    onRemoveToCart?: () => void;
  }

  let {
    id,
    amount = 0,
    className = "",
    onAddToCart,
    onRemoveToCart,
  }: Props = $props();
  let isDecrementHovered = $state(false);
  let isIncrementHovered = $state(false);

  let DecrementComponent = $derived(
    isDecrementHovered ? DecrementHover : Decrement,
  );
  let IncrementComponent = $derived(
    isIncrementHovered ? IncrementHover : Increment,
  );
  let incrementButton = $state<HTMLButtonElement | undefined>();
  let addToCartButton = $state<HTMLButtonElement | undefined>();

  let hadAmount = false;
  let hadFocusInside = false;

  $effect(() => {
    if (!amount) {
      isDecrementHovered = false;
      isIncrementHovered = false;
    }

    if (amount > 0 && incrementButton && !hadFocusInside)
      incrementButton.focus();

    if (amount > 0) hadAmount = true;
    else {
      if (hadFocusInside && hadAmount && addToCartButton) {
        addToCartButton.focus();
      }
      hadAmount = false;
      hadFocusInside = false;
    }
  });

  const handleKeyDown = (e: KeyboardEvent) => {
    if (e.key === "ArrowUp" || e.key === "ArrowRight") {
      e.preventDefault();
      onAddToCart?.();
    }
    if (e.key === "ArrowDown" || e.key === "ArrowLeft") {
      e.preventDefault();
      onRemoveToCart?.();
    }
  };
</script>

{#if !amount}
  <button
    class="cursor-pointer flex gap-1 p-1.5 items-center justify-center rounded-full bg-white ring-1 ring-inset ring-rose-400 preset-4 font-semibold min-w-20 hover:ring-red hover:text-red transition-[color_shadow] {className}"
    onclick={onAddToCart}
    bind:this={addToCartButton}
    aria-labelledby={`product-id-${id}`}
  >
    <AddToCartIcon aria-hidden="true" />
    Add to Cart
  </button>
{:else}
  <div
    class="bg-red flex items-center justify-between p-1.5 min-w-20 w-fit rounded-full preset-4 font-semibold text-white {className}"
  >
    <button
      type="button"
      onmouseenter={() => (isDecrementHovered = true)}
      onmouseleave={() => (isDecrementHovered = false)}
      class="cursor-pointer"
      aria-label="Decrease quantity"
      onclick={onRemoveToCart}
      onfocusin={() => (hadFocusInside = true)}
      onfocusout={() => (hadFocusInside = false)}
      onkeydown={handleKeyDown}
    >
      <DecrementComponent aria-hidden="true" />
    </button>
    <output aria-live="polite" aria-labelledby={`product-id-${id}`}>
      {amount}
    </output>
    <button
      bind:this={incrementButton}
      type="button"
      onmouseenter={() => (isIncrementHovered = true)}
      onmouseleave={() => (isIncrementHovered = false)}
      class="cursor-pointer"
      aria-label="Increase quantity"
      onclick={onAddToCart}
      onfocusin={() => (hadFocusInside = true)}
      onfocusout={() => (hadFocusInside = false)}
      onkeydown={handleKeyDown}
    >
      <IncrementComponent aria-hidden="true" />
    </button>
  </div>
{/if}
