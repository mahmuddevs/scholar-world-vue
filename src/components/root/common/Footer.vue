<script lang="ts" setup>
import {
  PhFacebookLogo,
  PhTwitterLogo,
  PhInstagramLogo,
  PhLinkedinLogo,
  PhMapPin,
  PhEnvelope,
  PhPhone
} from '@phosphor-icons/vue';

const currentYear = new Date().getFullYear();
</script>

<template>
  <footer class="w-full bg-gray-600 border-t border-border/10 transition-colors duration-300 mt-auto text-white">
    <div class="cont">
      <!-- Footer Columns Grid -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12 py-16">

        <!-- Column 1: Brand & About -->
        <div class="flex flex-col space-y-4">
          <router-link to="/"
            class="text-2xl font-bold text-white hover:opacity-85 transition-opacity duration-300 inline-block focus:outline-none focus:ring-2 focus:ring-primary rounded-md">
            ScholarWorld
          </router-link>
          <p class="text-white/80 text-sm leading-relaxed max-w-xs">
            Empowering students to achieve their dreams through education.
          </p>
        </div>

        <!-- Column 2: Quick Links -->
        <div class="space-y-4">
          <h6 class="text-white font-semibold">
            Quick Links
          </h6>
          <ul class="space-y-3">
            <li>
              <router-link to="/"
                class="text-sm text-white/80 hover:text-primary transition-all duration-300 inline-flex items-center hover:translate-x-1">
                Home
              </router-link>
            </li>
            <li>
              <router-link to="/scholarships"
                class="text-sm text-white/80 hover:text-primary transition-all duration-300 inline-flex items-center hover:translate-x-1">
                All Scholarships
              </router-link>
            </li>
            <li>
              <router-link to="/about"
                class="text-sm text-white/80 hover:text-primary transition-all duration-300 inline-flex items-center hover:translate-x-1">
                About Us
              </router-link>
            </li>
            <li>
              <router-link to="/contact"
                class="text-sm text-white/80 hover:text-primary transition-all duration-300 inline-flex items-center hover:translate-x-1">
                Contact
              </router-link>
            </li>
          </ul>
        </div>

        <!-- Column 3: Contact Us -->
        <div class="space-y-4">
          <h6 class="text-white font-semibold">
            Contact Us
          </h6>
          <ul class="space-y-3 text-sm text-white/80">
            <li class="flex items-start gap-2.5">
              <PhMapPin :size="18" class="text-white mt-0.5 shrink-0" />
              <span>
                123 Scholar Street<br />
                Eduville, EV 12345
              </span>
            </li>
            <li class="flex items-center gap-2.5">
              <PhEnvelope :size="18" class="text-white shrink-0" />
              <a href="mailto:contact@scholarworld.com"
                class="hover:text-primary transition-colors focus:outline-none focus:underline">
                contact@scholarworld.com
              </a>
            </li>
            <li class="flex items-center gap-2.5">
              <PhPhone :size="18" class="text-white shrink-0" />
              <a href="tel:1234567890" class="hover:text-primary transition-colors focus:outline-none focus:underline">
                (123) 456-7890
              </a>
            </li>
          </ul>
        </div>

        <!-- Column 4: Follow Us -->
        <div class="space-y-4">
          <h6 class="text-white font-semibold">
            Follow Us
          </h6>
          <div class="flex items-center gap-3">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer"
              class="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white/80 hover:text-primary hover:border-primary hover:bg-white/5 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-primary"
              aria-label="Follow us on Facebook">
              <PhFacebookLogo :size="20" weight="fill" />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer"
              class="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white/80 hover:text-primary hover:border-primary hover:bg-white/5 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-primary"
              aria-label="Follow us on Twitter">
              <PhTwitterLogo :size="20" weight="fill" />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer"
              class="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white/80 hover:text-primary hover:border-primary hover:bg-white/5 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-primary"
              aria-label="Follow us on Instagram">
              <PhInstagramLogo :size="20" weight="fill" />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer"
              class="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white/80 hover:text-primary hover:border-primary hover:bg-white/5 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-primary"
              aria-label="Follow us on LinkedIn">
              <PhLinkedinLogo :size="20" weight="fill" />
            </a>
          </div>
        </div>
      </div>

      <!-- Divider line -->
      <div class="border-t border-white/10"></div>

      <!-- Copyright Centered -->
      <div class="text-center text-xs text-white/60 tracking-wide py-6">
        &copy; {{ currentYear }} ScholarWorld. All rights reserved.
      </div>
    </div>
  </footer>
</template>
