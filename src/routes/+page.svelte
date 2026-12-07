<script lang="ts">
  import AddToCart from "#lib/components/button/AddToCart.svelte";
  import WaffleMobile from "../lib/assets/images/image-waffle-mobile.jpg";
</script>

<div class="flex flex-col gap-1 p-3">
  <div class="flex flex-col gap-4">
    <header>
      <h1 class="preset-1 text-rose-900">Desserts</h1>
    </header>
    <main>
      <section class="flex flex-col gap-2">
        <div class="items-center flex flex-col">
          <img src={WaffleMobile} alt="" class="rounded-lg" />
          <AddToCart amount={0} className="-mt-2.75" />
        </div>
        <div class="flex flex-col gap-0.5">
          <h2 class="preset-4 text-rose-500">Waffle</h2>
          <p class="preset-3 text-rose-900">Waffle with Berries</p>
          <p class="preset-3 text-red">$6.50</p>
        </div>
      </section>
    </main>
  </div>
</div>

<style lang="postcss">
  @reference "./layout.css";
  :global(body) {
    @apply bg-rose-50;
  }
</style>
