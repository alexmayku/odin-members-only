import { Controller } from "@hotwired/stimulus"

export default class extends Controller {
  static targets = ["menu", "toggle"]

  connect() {
    // Close menu on escape key
    this.handleEscape = this.handleEscape.bind(this)
    document.addEventListener("keydown", this.handleEscape)
  }

  disconnect() {
    document.removeEventListener("keydown", this.handleEscape)
  }

  toggle() {
    const isOpen = this.menuTarget.classList.toggle("is-open")
    this.toggleTarget.setAttribute("aria-expanded", isOpen)
    
    // Prevent body scroll when menu is open
    document.body.style.overflow = isOpen ? "hidden" : ""
  }

  close() {
    this.menuTarget.classList.remove("is-open")
    this.toggleTarget.setAttribute("aria-expanded", "false")
    document.body.style.overflow = ""
  }

  handleEscape(event) {
    if (event.key === "Escape" && this.menuTarget.classList.contains("is-open")) {
      this.close()
    }
  }

  // Close menu when clicking a link (for mobile navigation)
  closeOnNavigate() {
    this.close()
  }
}

