// Import only specific Bootstrap JS components to avoid registering the
// automatic Data API which can mutate the DOM before Vue hydration.
import Carousel from 'bootstrap/js/dist/carousel';
import Modal from 'bootstrap/js/dist/modal';
import Tooltip from 'bootstrap/js/dist/tooltip';

export default defineNuxtPlugin(() => {
  return {
    provide: {
      bootstrap: {
        Carousel,
        Modal,
        Tooltip,
      },
    },
  };
});
