<script lang="ts">
	import type { Skill } from "$lib/types/sanity";
	import HeadlineSection from "./HeadlineSection.svelte";

  interface SkillsSectionProps {
    skills: Skill[]
  }
  let { skills }: SkillsSectionProps = $props()
</script>

<section class="mt-l">
  <HeadlineSection sectionName="skills">
    Skills
  </HeadlineSection>
  
  <div class="wrapper default-margin">
    <div class="skills-container mt-m">
      {#each skills as skill}
        <i class={skill.iconClass}></i>
      {/each}
    </div>
  </div> <!-- class="wrapper default-margin"> -->
</section>

<style>
  .wrapper {
    display: flex;
    justify-content: center;
    align-items: center;
  }
  
  .skills-container {
    width: 40%;
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    row-gap: 16px;
    column-gap: 10px;
  }
  
  i {
    font-size: 80px;
    color: black;
  }
</style>