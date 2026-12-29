<!-- Recent post [Method: GET]
{{base_url}}/blog/recent

get post by slug [Method: GET]
{{base_url}}/blog/slug/top-10-trade-fairs-to-attend-in-2025-140

get post by id [Method: GET]
{{base_url}}/blog/6820221accdd9f2353cd9c3d

get all post by pagination [Method: GET]
{{base_url}}/blog?page=1&limit=2

update post by id [Method: PUT]
{{base_url}}/blog/6820221accdd9f2353cd9c3d

create post [Method: POST]
{{base_url}}/blog

Get releated post [Method: GET]
{{base_url}}/blog/related -->

# Api Documents

**Base API URL** - `http://localhost:4101/api/v1`

## Destination

### 1. Get All Destination (Pagination)

- Method: GET
- Route: `{{base_url}}/destination`

### 2. Create new Destination

- Method: POST
- Route: `{{base_url}}/destination`

#### Request Body

```json
{
  "name": "Georgia",
  "title": "Explore the Beautiful Country of Georgia",
  "excerpt": "Discover the stunning landscapes, rich culture, and delicious cuisine of Georgia",
  "content": "Georgia is a country located at the intersection of Europe and Asia... [long description]",
  "featuredImage": "/images/destination/georgia.jpg",
  "images": [
    "https://example.com/images/georgia-1.jpg",
    "https://example.com/images/georgia-2.jpg"
  ],
  "currency": "USD",
  "weather": "Mild climate with warm summers and cool winters",
  "bestTimeToVisit": "May to October",
  "localLanguages": ["Georgian", "Russian", "English"],
  "localCuisine": ["Khinkali", "Khachapuri", "Churchkhela"],
  "timeDifference": "India is 1 hour and 30 minutes ahead of Georgia",
  "highlights": [
    {
      "name": "Tbilisi Old Town",
      "caption": "Historic capital city",
      "description": "Explore the charming narrow streets and historic architecture",
      "imgSrc": "https://example.com/images/tbilisi.jpg"
    },
    {
      "name": "Kazbegi Mountains",
      "caption": "Stunning alpine scenery",
      "description": "Hike to the Gergeti Trinity Church with breathtaking views",
      "imgSrc": "https://example.com/images/kazbegi.jpg"
    }
  ],
  "location": {
    "country": "Georgia",
    "region": "Caucasus",
    "city": "Tbilisi",
    "coordinates": [41.7167, 44.7833]
  },
  "thingsToCarry": {
    "title": "Essential items for Georgia",
    "list": [
      "Comfortable walking shoes",
      "Layered clothing",
      "Travel adapter",
      "Sunscreen"
    ]
  },
  "faq": [
    {
      "title": "Visa Information",
      "list": [
        {
          "ques": "Do I need a visa for Georgia?",
          "ans": "Many nationalities can enter Georgia visa-free for up to 1 year"
        }
      ]
    }
  ],
  "tags": ["681ddcd982b1e9153b37a8c3", "681ddcba82b1e9153b37a8bf"],
  "seoTitle": "Georgia Travel Guide - Best Places to Visit",
  "seoDescription": "Complete travel guide to Georgia including top attractions, food, and travel tips",
  "destinationType": "world",
  "status": "published"
}
```

### 3. Get Destination By ID

- Method: GET
- Route: `{{base_url}}/destination/682c7ba1b6209a7aeed8c24b`

### 4. Get Destination By Slug

- Method: GET
- Route: `{{base_url}}/destination/slug/georgia`

### 5. Delete Destination By ID

- Method: DELETE
- Route: `{{base_url}}/destination/682c746f59e22931371421e6`

## Package

### 1. Create New Package

- Method: POST
- Route: `{{base_url}}/package`

```json
{
  "title": "Georgia 5N6D - Tbilisi, Kazbegi & Batumi",
  "excerpt": "Embark on a soul-stirring journey to Georgia – the Land Where Europe Meets Asia with Romingo Travel Experiences.",
  "content": "From the cobbled charm of old Tbilisi to the serene beauty of the Caucasus mountains, Georgia welcomes you with a warm blend of ancient history, natural wonders, and legendary hospitality. Stroll through UNESCO-listed towns, marvel at dramatic canyons and mystical caves, and ride cable cars that unveil breathtaking views of Batumi's Black Sea coast.",
  "durationNights": 5,
  "featuredImage": "/images/packages/georgia-5n6d.jpg",
  "images": [
    "/images/packages/georgia-1.jpg",
    "/images/packages/georgia-2.jpg"
  ],
  "highlights": [
    {
      "name": "Tbilisi City Tour",
      "caption": "Explore the historic capital",
      "description": "Discover the old town's cobbled streets and sulfur baths",
      "image": "/images/highlights/tbilisi.jpg"
    },
    {
      "name": "Kazbegi Mountains",
      "caption": "Caucasus Mountain adventure",
      "description": "4x4 Jeep ride to Gergeti Trinity Church with stunning views",
      "image": "/images/highlights/kazbegi.jpg"
    },
    {
      "name": "Batumi Black Sea Coast",
      "caption": "Coastal charm",
      "description": "Explore the vibrant Batumi boulevard and botanical gardens",
      "image": "/images/highlights/batumi.jpg"
    }
  ],
  "itinerary": [
    {
      "day": "Day 1",
      "title": "Arrival & Tbilisi City Tour",
      "description": "Upon arrival at Tbilisi International Airport, you will be warmly greeted by our friendly English-speaking driver. After a comfortable transfer, check in at your hotel and unwind. Later, embark on an exciting Tbilisi City Tour to explore the charm and history of Georgia’s capital. Enjoy the vibrant atmosphere before returning to the hotel for an overnight stay in Tbilisi.",
      "highlights": ["Tbilisi City Tour"]
    },
    {
      "day": "Day 2",
      "title": "Ananuri – Gudauri – Kazbegi Tour (Scenic Mountain Drive)",
      "description": "Start your day with a delicious breakfast at the hotel before setting out on a full-day excursion to the breathtaking Greater Caucasus Mountains. Your journey begins with a scenic stop at the historic Ananuri Fortress and the stunning Jinvali Reservoir. Continue to the Gudauri Viewpoint, also known as the Friendship Monument, for panoramic mountain views. From there, switch to a 4x4 Jeep and head to Kazbegi (Stepantsminda) to visit the iconic Gergeti Trinity Church, nestled high in the mountains. After a day filled with natural beauty and cultural landmarks, return to Tbilisi for an overnight stay.",
      "highlights": [
        "Ananuri Fortress",
        "Jinvali Reservoir",
        "Gudauri Viewpoint",
        "Kazbegi",
        "Gergeti Trinity Church"
      ]
    },
    {
      "day": "Day 3",
      "title": "Prometheus Cave & Transfer to Batumi",
      "description": "After enjoying breakfast at the hotel, check out and begin your journey towards one of Georgia’s natural marvels—the stunning Prometheus Cave. Explore its fascinating underground formations before continuing your drive to the coastal city of Batumi, nestled on the shores of the Black Sea. Spend the evening at leisure, soaking in the relaxed seaside atmosphere. Overnight stay in Batumi.",
      "highlights": ["Prometheus Cave", "Batumi (Black Sea coast)"]
    },
    {
      "day": "Day 4",
      "title": "Batumi City Tour & Botanical Garden",
      "description": "Begin your day with a hearty breakfast at the hotel, followed by an exciting Batumi City Tour. Stroll along the scenic Batumi Boulevard and admire the romantic Ali & Nino Statue. Explore the charming Piazza Square before enjoying a cable car ride that offers breathtaking panoramic views of the city and coastline. Later, immerse yourself in the natural beauty of the Batumi Botanical Garden. Return to the hotel for a relaxing overnight stay in Batumi.",
      "highlights": [
        "Batumi Boulevard",
        "Ali & Nino Statue",
        "Piazza Square",
        "Cable Car ride",
        "Batumi Botanical Garden"
      ]
    },
    {
      "day": "Day 5",
      "title": "Martvili Canyon & Mtskheta Tour",
      "description": "After breakfast at the hotel, set out on a memorable excursion to the stunning Martvili Canyon, where you can marvel at its turquoise waters and dramatic cliffs. On the way, enjoy a short stop in Mtskheta, one of Georgia’s oldest cities and a UNESCO World Heritage Site, rich in historical and spiritual significance. Continue your journey back to Tbilisi for an overnight stay.",
      "highlights": ["Martvili Canyon", "Mtskheta"]
    },
    {
      "day": "Day 6",
      "title": "Departure",
      "description": "Enjoy your final breakfast at the hotel before checking out. You will then be transferred to Tbilisi International Airport for your departure, carrying wonderful memories of your Georgian adventure."
    }
  ],
  "inclusions": [
    "Accommodation on double sharing basis",
    "Daily Breakfast at the hotel",
    "Private Vehicle with English-speaking driver",
    "All Airport Transfers",
    "Tbilisi & Batumi Cable Car Rides",
    "4x4 Jeep Ride for Kazbegi"
  ],
  "exclusions": [
    "International Flights",
    "Visa & Travel Insurance charges (INR 4000 Per Person approx.)",
    "TCS @ 5% (Refundable in ITR)",
    "Any kind of Sightseeing or entry tickets apart from those specifically mentioned in the inclusions.",
    "TCS @ 5% (Mandatory by Indian Government and refundable in your income tax returns)",
    "Anything that is not mentioned in the Inclusions.",
    "Personal expenses like tips, telephone calls, laundry"
  ],
  "packageCategory": {
    "name": "leisure",
    "grouping": "individual"
  },
  "destination": "682c7ba1b6209a7aeed8c24b",
  "price": {
    "listPrice": 494000,
    "currency": "INR"
  },
  "stay": [
    {
      "name": "Hotel Brim",
      "rating": 4,
      "description": "3-star hotel in Tbilisi city center",
      "address": "Tbilisi City Center",
      "roomType": "Double",
      "images": ["/images/hotels/brim.jpg"]
    },
    {
      "name": "New Wave Hotel",
      "rating": 4,
      "description": "Beachfront hotel in Batumi",
      "address": "Batumi Beachfront",
      "roomType": "Double",
      "images": ["/images/hotels/newwave.jpg"]
    }
  ],
  "label": "trending",
  "tags": ["681ddcd982b1e9153b37a8c3", "681ddcba82b1e9153b37a8bf"],
  "seoTitle": "Georgia 5N6D Package - Tbilisi, Kazbegi & Batumi Tour",
  "seoDescription": "Complete 5 nights 6 days Georgia tour package covering Tbilisi, Kazbegi mountains and Batumi's Black Sea coast with Romingo Travel",
  "status": "published"
}
```

### 2. Get All Packages [Pagination]

- Method: GET
- Route: `{{base_url}}/package`

### 3. Get Package by slug

- Method: GET
- Route: `{{base_url}}/package/slug/georgia-5n6d-tbilisi-kazbegi-and-batumi`

### 4. Get Package by ID

- Method: GET
- Route: `{{base_url}}/package/682f050abef8fd5d8b432ec6`
