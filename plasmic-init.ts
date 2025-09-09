import { initPlasmicLoader } from "@plasmicapp/loader-nextjs";
import HelloWorld from "./components/HelloWorld";

export const PLASMIC = initPlasmicLoader({
  projects: [
    {
      id: "9diCvNeCDYSf3DLMwybZsH",
      token: "Z7TIfiUwidSXW0TCSOHNmC4SPM6Mm8DBzM4D2EBk6lmwgpOfCoxYzUXkj0lRmlDPcYLCwLhF3zEIKdAk0w",
    },
  ],

  // By default Plasmic will use the last published version of your project.
  // For development, you can set preview to true, which will use the unpublished
  // project, allowing you to see your designs without publishing.  Please
  // only use this for development, as this is significantly slower.
  preview: false,
});

// You can register any code components that you want to use here; see
// https://docs.plasmic.app/learn/code-components-ref/
// And configure your Plasmic project to use the host url pointing at
// the /plasmic-host page of your nextjs app (for example,
// http://localhost:3000/plasmic-host).  See
// https://docs.plasmic.app/learn/app-hosting/#set-a-plasmic-project-to-use-your-app-host

// Register the HelloWorld component
PLASMIC.registerComponent(HelloWorld, {
  name: "HelloWorld",
  props: {
    message: {
      type: "string",
      defaultValue: "Hello, World!",
      description: "The message to display"
    },
    textColor: {
      type: "color",
      defaultValue: "#000000",
      description: "Text color"
    },
    backgroundColor: {
      type: "color", 
      defaultValue: "#ffffff",
      description: "Background color"
    },
    fontSize: {
      type: "string",
      defaultValue: "16px",
      description: "Font size (e.g., 16px, 1.2em)"
    }
  }
});
