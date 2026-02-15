<script lang="ts">
	import type { ProcessedTextContent } from '$lib/types/sanity.js';

    let { data } = $props();
    
    const project = $derived(data.project);

    const company = $derived(project?.company);
    const name = $derived(project?.name);
    const dateAccomplished = $derived(project?.dateAccomplished);
    const stack = $derived(project?.stack);
    const projectImageUrl = $derived(project?.projectImageUrl);
    const content = $derived(project?.content);
    
    
    function getTagFromStyle(
        style: ProcessedTextContent["style"]
    ): string {
        if(style === "normal") {
            return "p"
        } else {
            return style
        }
    }
</script>



<main class="default-margin work-page">

    <h4>{company}</h4>
    <div class="underscore"></div>
    <h2 class="mb-s">{name}</h2>
    <img    src={projectImageUrl} 
            alt={name} 
            class="project-image">

    <div class="project-container mt-m">
        <div class="meta-data">
            <h3 class="semi-bold">date</h3>
            <p>{dateAccomplished?.slice(0, 7)}</p>
            <h3 class="semi-bold-mt-m">Teck Stack</h3>
            <ul>
                {#each stack as skill}
                    <li>{skill}</li>
                {/each}
            </ul>
        </div> <!-- class="meta-data"> -->

        <div class="project-text">
            {#each content as block}
                {#if block.type === "text"}
                    <svelte:element this={getTagFromStyle(block.style)}>
                        {block.textToRender}
                    </svelte:element>
                {:else}
                    <img    src={block.url} 
                            alt="" 
                            class="content-image">
                {/if}
            {/each}
        </div> <!-- class="project-text"> -->
    </div> <!-- class="project-container mt-m"> -->

</main> <!-- class="default-margin work-page"> -->



<style>
    .work-page {
        padding-top: 80px;
        padding-bottom: 140px;
    }

    .project-image {
        width: 100%;
        max-height: 450px;
        object-fit: cover;
    }

    .content-image {
        width: 100%;
    }

    .project-container {
        display: flex;
    }

    .meta-data {
        min-width: 200px;
    }

    .project-text {
        
    }


</style>