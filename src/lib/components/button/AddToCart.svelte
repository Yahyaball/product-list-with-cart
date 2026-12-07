<script lang="ts">
  import AddToCartIcon from "../../assets/images/icon-add-to-cart.svg?component";
  import Decrement from "../../assets/images/icon-decrement-default.svg?component";
  import DecrementHover from "../../assets/images/icon-decrement-hover.svg?component";
  import Increment from "../../assets/images/icon-increment-default.svg?component";
  import IncrementHover from "../../assets/images/icon-increment-hover.svg?component";

  interface Props {
    amount?: number;
    className?: string;
  }

  let { amount = 0, className = "" }: Props = $props();
  let isDecrementHovered = $state(false);
  let isIncrementHovered = $state(false);

  let DecrementComponent = $derived(
    isDecrementHovered ? DecrementHover : Decrement,
  );
  let IncrementComponent = $derived(
    isIncrementHovered ? IncrementHover : Increment,
  );
</script>

{#if !amount}
  <button
    class="cursor-pointer flex gap-1 p-1.5 items-center justify-center rounded-full bg-white ring-1 ring-inset ring-rose-400 preset-4 font-semibold min-w-20 hover:ring-red hover:text-red transition-[color_shadow] {className}"
  >
    <AddToCartIcon />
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
      aria-label="Subtract cart amount"
    >
      <DecrementComponent />
    </button>
    <output aria-live="polite">{amount}</output>
    <button
      type="button"
      onmouseenter={() => (isIncrementHovered = true)}
      onmouseleave={() => (isIncrementHovered = false)}
      class="cursor-pointer"
      aria-label="Add cart amount"
    >
      <IncrementComponent />
    </button>
  </div>
{/if}
