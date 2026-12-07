<script lang="ts">
  import { formatCurrency } from "#lib/utils/formatCurrency.ts";
  import AddToCart from "./button/AddToCart.svelte";

  interface Props {
    id: number;
    imageMobile: string;
    imageTablet: string;
    imageDesktop: string;
    category: string;
    name: string;
    amount: number;
    price: number;
    onAddToCart: () => void;
    onRemoveToCart: () => void;
  }

  let {
    id,
    imageMobile,
    imageTablet,
    imageDesktop,
    category,
    name,
    amount,
    price,
    onAddToCart,
    onRemoveToCart,
  }: Props = $props();
</script>

<li class="flex flex-col gap-2">
  <div class="items-center flex flex-col">
    <picture>
      <source media="(min-width: 64rem)" srcset={imageDesktop} />
      <source media="(min-width: 48rem)" srcset={imageTablet} />
      <img
        src={imageMobile}
        alt=""
        class={`rounded-lg outline-2 -outline-offset-2 ${amount > 0 ? "outline-red" : "outline-transparent"}`}
      />
    </picture>
    <AddToCart
      {id}
      {amount}
      className="-mt-2.75"
      {onAddToCart}
      {onRemoveToCart}
    />
  </div>
  <div class="flex flex-col gap-0.5">
    <h2 class="preset-4 text-rose-500">{category}</h2>
    <p class="preset-3 text-rose-900" id={`product-id-${id}`}>{name}</p>
    <p class="preset-3 text-red">
      {formatCurrency.format(price)}
    </p>
  </div>
</li>
