const env = (process.env.ENV as string) || "development";
const host = (process.env.HOST as string) || "http://localhost:4100";
const apiHost = (process.env.API_HOST as string) || "http://localhost:4101";
const config = {
  ENV: env,
  PORT: Number(process.env.PORT) || 4100,
  HOST: host,
  API_HOST: apiHost,
  WEBSITE: {
    name: "First Choice Trips",
    brandName: "FCTRIPS",
    // logo: "/images/fctrips-logo.png",
    logo: "/images/fctrips-logo.jpg",
    contact: {
      website: host,
      contactPersol: "Abhishek Sharma",
      email: "connect@fctrips.com",
      countryCode: "+91",
      phone: "8585900065",
      whatsApp: "918585900065",
      address: "204, DDA 1, District Centre, Janakpuri, Delhi, India 110058",
    },
    social: {
      facebook: "https://www.facebook.com/firstchoicetrips",
      instagram: "https://www.instagram.com/first_choice_trips/",
      twitter: "https://x.com/fctrips",
      // linkedin: "https://linkedin.com/fctrips",
      pinterest: "https://www.pinterest.com/fctrips/",
      youtube: "https://www.youtube.com/channel/UCtkE6m38iqFWIfa4iOFUFBw",
    },
    verificationSlug: {
      email: "https://www.fctrips.com/verify-email",
      unsubscribe: "https://www.fctrips.com/unsubscribe",
      resetPassword: "https://www.fctrips.com/reset-password",
    },
    copyright: {
      name: "FCTRIPS",
      url: "https://fctrips.com",
      year: new Date().getFullYear(),
    },
  },
};

export default config;
