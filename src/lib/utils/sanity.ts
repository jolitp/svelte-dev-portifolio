import type { ProcessedImageContent, ProcessedProject, ProcessedTextContent, RawImageContent, RawTextContent, SanityProject } from "$lib/types/sanity";
import { createClient, type ClientConfig} from "@sanity/client";
import ImageUrlBuilder from "@sanity/image-url";

const config: ClientConfig = {
  projectId: "tfz764x7",
  dataset: 'production',
  useCdn: true,
  apiVersion: '2024-09-29',
}

const sanityClient = createClient(config)
export default sanityClient

export function processProjectEntry(rawProject: SanityProject) {
  const builder = ImageUrlBuilder(sanityClient)
  const projectImageUrl = builder.image(rawProject.image).url()

  const processedProject: ProcessedProject = {
    name: rawProject.name,
    company: rawProject.company,
    dateAccomplished: rawProject.date,
    stack: rawProject.stack,
    slug: rawProject.slug,
    projectImageUrl: projectImageUrl,
    content: rawProject.content.map(processProjectContent)
  }

  return processedProject
}

function processProjectContent(content: RawTextContent | RawImageContent) {
  if(content._type === "block") {
    // process text content
    const processedTextContent: ProcessedTextContent = {
      type: 'text',
      style: content.style,
      textToRender:  content.children
                            .map(elem => elem.text)
                            .join('\n')
    }
    return processedTextContent
  } else {
    // process image content
    const builder = ImageUrlBuilder(sanityClient)
    const projectImageUrl = builder.image(content).url()

    const processedImageContent: ProcessedImageContent = {
      type: 'image',
      url: projectImageUrl
    }
    return processedImageContent
  }
}