<script lang="ts">
  import { HeadlineSection } from "$components";
	import type { ProcessedProject } from "$lib/types/sanity";

  interface MyWorkSectionProps {
    projects: ProcessedProject[]
  }
  
  let { projects }: MyWorkSectionProps = $props()
  let mainProject = $derived(projects[0])
  let otherProjects = $derived(projects.slice(1))
  
</script>

<section class="mt-l">
  <HeadlineSection sectionName="my-work">
    My Work
  </HeadlineSection>
  <div class="default-margin projects-container mt-m">


    <article class="main-project mb-m">

      <a href={`/work/${mainProject.slug}`}>
        <img  src={mainProject.projectImageUrl} 
              alt={mainProject.name}>
      </a>

      <div class="project-info mt-s">
        <div class="title-and-company">
          <h3 class="semi-bold"> {mainProject.name} </h3>
          <p class="company dark-grey"> {mainProject.company} </p>
        </div> <!-- class="title-and-company"> -->
        <a  href={`/work/${mainProject.slug}`}
            class="btn-to-article">
          →
        </a>
      </div> <!-- class="project-info mt-s"> -->

    </article> <!-- class="main-project mb-m"> -->

    <div class="more-projects-container">

      {#each otherProjects as project}
        <article class="project">

          <a href={`/work/${project.slug}`}>
            <img  src={project.projectImageUrl} 
                  alt={project.name}>
          </a>

          <div class="project-info mt-s">
            <div class="title-and-company">
              <h3 class="semi-bold"> {project.name} </h3>
              <p class="company dark-grey"> {project.company} </p>
            </div> <!-- class="title-and-company"> -->
            <a  href={`/work/${project.slug}`}
                class="btn-to-article">
              →
            </a>
          </div> <!-- class="project-info mt-s"> -->
          
        </article>
      {/each}

    </div> <!-- class="more-projects-container"> -->

  </div> <!-- class="default-margin projects-container mt-m"> -->
</section> <!-- class="mt-l"> -->

<style>
  img {
    width: 100%;
    border-radius: 20px;
    object-fit: cover;
    cursor: pointer;
  }
  
  .more-projects-container {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
  }
  
  .more-projects-container img {
    height: 350px;
  }
  
  .main-project img {
    max-height: 450px;
  }
  
  .project {
    width: 48%;
  }
  
  .project-info {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  
  .btn-to-article {
    display: block;
    font-size: 40px;
    border: 1px solid black;
    border-radius: 40px;
    padding: 0px 24px;
  }
  
  .company {
    font-size: 18px;
    margin-bottom: 0;
  }
</style>