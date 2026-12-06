<template>
  <nav class="navbar">
    <div class="navbar-inner">
      <div class="center-section">
        <div class="logo-container">
          <img src="@/assets/logo-icon.webp" alt="Logo" class="logo1" />
        </div>
        <ul class="nav-links">
          <li><a href="#branze">Branże</a></li>
          <li><a href="#produkty">Produkty</a></li>
          <li><a href="#uslugi">Usługi</a></li>
          <li><a href="#aktualnosci">Aktualności</a></li>
          <li><a href="#kontakt">Kontakt</a></li>
          <li><a href="#referencje">Referencje</a></li>
          <li>
            <a href="#sk-support-lead" class="nav-support-link" title="Wesprzyj rozwój"
              ><svg class="sk-heart" viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path fill="currentColor" d="M7.655 14.916v-.001h-.002l-.006-.003-.018-.01a22.066 22.066 0 0 1-3.744-2.584C2.045 10.731 0 8.35 0 5.5 0 2.836 2.086 1 4.25 1 5.797 1 7.153 1.802 8 3.02 8.847 1.802 10.203 1 11.75 1 13.914 1 16 2.836 16 5.5c0 2.85-2.044 5.231-3.886 6.818a22.094 22.094 0 0 1-3.433 2.414 7.152 7.152 0 0 1-.31.17l-.018.01-.008.004a.75.75 0 0 1-.69 0Z"/></svg><span>Wesprzyj</span></a
            >
          </li>
        </ul>
      </div>
      <div class="search-container">
        <button
          type="button"
          class="search-button"
          aria-label="Szukaj"
          :aria-expanded="showSearch ? 'true' : 'false'"
          @click="toggleSearch">
          <img src="@/assets/search-icon.webp" alt="" class="search-icon" />
        </button>
        <input
          ref="search"
          type="search"
          class="search-input"
          :class="{ expanded: showSearch }"
          placeholder="Szukaj..." aria-label="Szukaj w serwisie" />
      </div>
    </div>
  </nav>
</template>

<script src="@/data/NavbarScript.js"></script>
<style src="@/styles/NavbarStyle.css"></style>
