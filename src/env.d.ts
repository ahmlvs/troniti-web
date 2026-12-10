declare namespace App {
  interface Locals {
    /** The languages the page being built exists in, when not every one (an article not yet translated): the head
     * names only those as its versions, and the switcher sends the others to their homepage (src/i18n). */
    langs?: string[];
  }
}
