// Made-up sample data for the API docs. Never put a real customer, price,
// password or token here. The tests check every example against its Joi schema.
const id = "665f1c2ab7e4d3001f8a9b01";
const password = "sample-password";

export default {
  register: {
    fullname: "Sample User",
    email: "user@example.com",
    phone: "919999999999",
    password,
    consent: true,
  },
  login: { email: "admin@example.com", password },
  forgotPassword: { email: "user@example.com" },
  resetPassword: { newPassword: "new-sample-password" },
  changePassword: {
    oldPassword: password,
    newPassword: "new-sample-password",
    confirmNewPassword: "new-sample-password",
  },

  createPost: {
    title: "Sample post",
    excerpt: "One or two lines for the blog list.",
    content: "<p>The full text.</p>",
    status: "draft",
  },
  updatePost: { title: "Sample post, edited", status: "published" },

  createCategory: { name: "Sample", title: "Sample category", type: "post" },
  updateCategory: { description: "A short description." },

  createTag: { name: "Sample tag", type: "package" },
  updateTag: { description: "A short description." },

  createDestination: {
    name: "Sample City",
    title: "Sample City travel guide",
    excerpt: "One or two lines for the list.",
    content: "<p>The full text.</p>",
    location: { country: "Sampleland", region: "North", city: "Sample City" },
    destinationType: "world",
    status: "draft",
  },
  updateDestination: { status: "published" },

  createPackage: {
    title: "Sample leisure package",
    packageCategory: { name: "leisure", grouping: "individual" },
    destination: id,
    excerpt: "One or two lines for the package list.",
    content: "<p>The full text.</p>",
    durationNights: 3,
    itinerary: [
      { day: "Day 1", title: "Arrival", description: "Transfer to the hotel." },
    ],
    price: { listPrice: 1000, currency: "INR", priceNote: "Sample price" },
    status: "draft",
  },
  createTradeFair: {
    title: "Sample trade fair package",
    slug: "sample-trade-fair",
    packageCategory: { name: "tradefair", grouping: "group" },
    destination: id,
    template: "expo",
    tradeFair: {
      fairName: "Sample Fair",
      startsOn: "2030-01-10",
      endsOn: "2030-01-13",
      city: "Sample City",
      country: "Sampleland",
      region: "global",
    },
  },
  updatePackage: { status: "published" },

  createLead: {
    fullname: "Sample Visitor",
    email: "visitor@example.com",
    phone: {
      isoCode: "IN",
      countryCode: "+91",
      internationalNumber: "+91 99999 99999",
      nationalNumber: "9999999999",
    },
    message: "Please call me back.",
    travellerCount: { adults: 2 },
  },

  createNewsletterSubscriber: {
    email: "visitor@example.com",
    name: "Sample Visitor",
  },
};
