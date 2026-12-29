# Website Update & Feature Implementation — TODO List

**Project:** FCTrips Website Updates  
**Date:** December 21, 2026  
**Status:** Open / Pending Execution

---

## 1. Quick Summary

| Task ID    | Section / Page            | Task Description                                  | Status |
| :--------- | :------------------------ | :------------------------------------------------ | :----- |
| **WEB-01** | Global (Footer / Contact) | Update registered office address                  | `DONE` |
| **WEB-02** | About Us                  | Update company statistics & impact metrics        | `DONE` |
| **WEB-03** | About Us                  | Update "Meet Our Travel Experts" team profiles    | `DONE` |
| **WEB-04** | Site-Wide / New Page      | Introduce new **Gallery** page                    | `DONE` |
| **WEB-05** | Home & Packages           | Introduce **APPP EXPO** package & gallery entry   | `TODO` |
| **WEB-06** | Home & Packages           | Introduce **Canton Fair** package & gallery entry | `TODO` |
| **WEB-07** | Home & Packages           | Introduce Package #3 _(Details TBD)_              | `TODO` |

---

## 2. Detailed Action Items

### WEB-01: Update Current Office Address

Replace the existing office address across all site touchpoints (Footer, Contact Us page, Legal pages, and SEO schema) with:

> **204, DDA 1, District Centre, Janakpuri, Delhi, India 110058**

- [ ] **DONE:** Update address in the global footer component.
- [ ] **DONE:** Update address and embedded map pin on the Contact Us page.
- [ ] **DONE:** Verify structured data / metadata reflects the updated address.

---

### WEB-02: Update "About Us" Page Statistics

Update the key metrics on the **About Us** page with the following values:

- **Trips Organized:** `500+`
- **Happy Travelers:** `1500+`
- **Destinations Covered:** `35+`
- **Average Rating:** `4.7`

- [ ] **DONE:** Update the stats counter values on the About Us page.
- [ ] **DONE:** Verify responsive formatting and counter animations on desktop and mobile.

---

### WEB-03: Update "Meet Our Travel Experts" (About Us Page)

#### A. Replace Akshay Bhaskar with Vivek Gautam

- [ ] **DONE:** Remove **Akshay Bhaskar** from the team section and add **Vivek Gautam** using the details below:

```json
{
  "name": "Vivek Gautam",
  "role": "Director",
  "image": "/images/team/vivek-gautam.jpg",
  "email": "vivek@fctrips.com",
  "linkedin": "https://www.linkedin.com/in/vivek-gautam-6a44731b1/"
}
```

#### B. Update Heena Manhas's Details

- [ ] **DONE:** Update **Heena Manhas**'s profile using the details below:

```json
{
  "name": "Heena Manhas",
  "role": "International Tours Lead",
  "image": "/images/team/heena-manhas.jpeg",
  "email": "connect@fctrips.com",
  "linkedin": "https://www.linkedin.com/in/heena-manhas-29b91810a/"
}
```

- [ ] **DONE:** Confirm both image assets exist in `/images/team/` and are properly optimized.
- [ ] **DONE:** Test email (`mailto:`) and LinkedIn links.

---

### WEB-04: Introduce Gallery Page

- [ ] **DONE:** Create a dedicated `/gallery` page route.
- [ ] **DONE:** Add the **Gallery** link to the main navigation bar and footer.
- [ ] **DONE:** Implement a responsive image grid with lightbox preview and lazy loading.

---

### WEB-05 to WEB-07: Introduce New Packages

#### 1. APPP EXPO (`WEB-05`)

- [ ] **DONE:** Update the trade fair gallery on the Home page with **APPP EXPO**.
- [ ] **TODO:** Create a new slug page (e.g., `/packages/appp-expo`) with package details and inquiry CTA.

#### 2. Canton Fair (`WEB-06`)

- [ ] **DONE:** Update the trade fair gallery on the Home page with **Canton Fair**.
- [ ] **TODO:** Create a new slug page (e.g., `/packages/canton-fair`) with package details and inquiry CTA.

#### 3. Package #3 — `[Pending Details]` (`WEB-07`)

- [ ] **TODO:** Add package name and details.
- [ ] **DONE:** Update the trade fair gallery on the Home page.
- [ ] **TODO:** Create a new slug page.

---

## 3. Pre-Deployment QA

- [ ] **TODO:** Verify all new images load without `404` errors.
- [ ] **TODO:** Check SEO metadata (`title`, `description`, Open Graph) on all new pages.
- [ ] **TODO:** Test mobile and cross-browser responsiveness before deploying to production.
