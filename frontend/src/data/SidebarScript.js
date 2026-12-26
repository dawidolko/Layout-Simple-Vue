/* State of the side menu.
   isCollapsed: Null means the visitor has not chosen yet. The stylesheet then decides from the screen width,
   so the prerendered page is right before any script has run. */
const FITS_BESIDE_CONTENT = "(min-width: 1351px)";

export default {
  name: "MainSidebar",
  data() {
    return {
      isCollapsed: null,
    };
  },
  methods: {
    toggleSidebar() {
      const shownNow =
        this.isCollapsed === null
          ? window.matchMedia(FITS_BESIDE_CONTENT).matches
          : !this.isCollapsed;
      this.isCollapsed = shownNow;
    },
    closeAfterLink(event) {
      if (!event.target.closest("a")) return;
      if (!window.matchMedia(FITS_BESIDE_CONTENT).matches) this.isCollapsed = true;
    },
  },
};
