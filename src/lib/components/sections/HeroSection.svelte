<script lang="ts">
	import { goto } from "$app/navigation";
  import { Button} from "$components";
  
  function onclick() {
    goto("/#contact-form")
  }

</script>

<section class="hero-section default-margin">
  <h3>Hello I'm Nik</h3>
  <div class="underscore mb-m">
  </div>
  <h1>I'm a Svelte developer creating intuitive and performant</h1>
  <h1 class="dark-grey mb-m">Web Experiences.</h1>
  <Button {onclick}> Let's Talk </Button>
</section>

<style>
  .hero-section {
    padding-top: 60px;
  }
</style>