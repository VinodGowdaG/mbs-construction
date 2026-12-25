
export type FestiveEvent = {
  id: string;
  name: string;
  startDate: string; // MM-DD
  endDate: string;   // MM-DD
  heading: string;
  message: string;
  greeting: string;
  image?: string;
  ctaText?: string;
  ctaLink?: string;
};

export const eventsData: FestiveEvent[] = [
  {
    id: "new-year",
    name: "New Year",
    startDate: "12-31",
    endDate: "01-05",
    heading: "Happy New Year!",
    message:
      "May the New Year bring new opportunities, stronger foundations and greater success.",
    greeting: "Wishing you a prosperous year ahead!",
    image: "/images/events/new-year.png",
  },
  {
    id: "Sankranti",
    name: "Sankranti",
    startDate: "01-14",
    endDate: "01-16",
    heading: "Happy Sankranti",
    message:
      "Celebrating the harvest season and the spirit of new beginnings.",
    greeting: "Wishing you a prosperous new year!",
    image: "/images/events/sankranti.png",
  },
  {
    id: "republic-day",
    name: "Republic Day",
    startDate: "01-26",
    endDate: "01-27",
    heading: "Happy Republic Day",
    message:
      "Celebrating the spirit of unity, freedom and progress. Let's continue building a stronger India.",
    greeting: "Proud to be Indian!",
    image: "/images/events/republic-day.png",
  },
  {
    id: "Vishwa-Karma-Jayanti",
    name: "Vishwakarma Jayanti",
    startDate: "02-19",
    endDate: "02-20",
    heading: "Happy Vishwakarma Jayanti",
    message:
      "Celebrating the contributions of artisans and craftsmen to society.",
    greeting: "Wishing you a prosperous year!",
    image: "/images/events/vishwakarma-jayanti.png",
  },
  {
    id: "Maha-Shivaratri",
    name: "Maha Shivaratri",
    startDate: "03-05",
    endDate: "03-07",
    heading: "Happy Maha Shivaratri",
    message:
      "Celebrating the spiritual significance and devotion associated with Lord Shiva.",
    greeting: "Wishing you a blessed day!",
    image: "/images/events/maha-shivaratri.png",
  },
  {
    id: "Ramzan",
    name: "Ramzan",
    startDate: "03-10",
    endDate: "03-12",
    heading: "Happy Ramzan",
    message:
      "Celebrating the holy month of Ramzan and the spirit of reflection and devotion.",
    greeting: "Wishing you a blessed Ramzan!",
    image: "/images/events/ramzan.png",
  },
  {
    id: "Good-Friday",
    name: "Good Friday",
    startDate: "03-26",
    endDate: "03-26",
    heading: "Happy Good Friday",
    message:
      "Reflecting on the sacrifice and redemption associated with this holy day.",
    greeting: "Wishing you a blessed Good Friday!",
    image: "/images/events/good-friday.png",
  },
  {
    id: "ambedkar-jayanti",
    name: "Ambedkar Jayanti",
    startDate: "04-14",
    endDate: "04-14",
    heading: "Remembering Dr. B. R. Ambedkar",
    message:
      "Honouring the visionary who inspired equality, knowledge and progress.",
    greeting: "Let us build a better tomorrow.",
    image: "/images/events/ambedkar-jayanti.png",
  },
  {
    id: "sri-ram-navami",
    name: "Sri Ram Navami",
    startDate: "04-15",
    endDate: "04-15",
    heading: "Happy Sri Ram Navami",
    message:
      "Celebrating the birth of Lord Rama and the values he represents.",
    greeting: "Wishing you a blessed Sri Ram Navami!",
    image: "/images/events/sri-ram-navami.png",
  },
  {
    id: "hanuman-jayanti",
    name: "Hanuman Jayanti",
    startDate: "04-20",
    endDate: "04-20",
    heading: "Happy Hanuman Jayanti",
    message:
      "Celebrating the valor and devotion of Lord Hanuman.",
    greeting: "Wishing you a blessed Hanuman Jayanti!",
    image: "/images/events/hanuman-jayanti.png",
  },
  {
    id: "labour-day",
    name: "Labour Day",
    startDate: "05-01",
    endDate: "05-01",
    heading: "Happy Labour Day",
    message:
      "Every strong structure begins with the dedication and hard work of people. We salute every worker who helps build our world.",
    greeting: "Respect. Recognise. Celebrate.",
    image: "/images/events/labour-day.png",
  },

  {
    id: "environment-day",
    name: "World Environment Day",
    startDate: "06-05",
    endDate: "06-05",
    heading: "World Environment Day",
    message:
      "Building a better future means protecting the environment we all share.",
    greeting: "Build responsibly. Live sustainably.",
    image: "/images/events/environment-day.png",
  },
  {
    id: "independence-day",
    name: "Independence Day",
    startDate: "08-15",
    endDate: "08-15",
    heading: "Happy Independence Day",
    message:
      "Celebrating the courage, unity and dreams that continue to build our nation.",
    greeting: "Together, let's build a stronger India!",
    image: "/images/events/independence-day.png",
  },
  {
    id: "janmashtami",
    name: "Janmashtami",
    startDate: "08-24",
    endDate: "08-25",
    heading: "Happy Janmashtami",
    message:
      "Celebrating the birth of Lord Krishna and the values he represents.",
    greeting: "Wishing you a blessed Janmashtami!",
    image: "/images/events/janmashtami.png",
  },
  {
    id: "Ganesh-Chaturthi",
    name: "Ganesh Chaturthi",
    startDate: "09-03",
    endDate: "09-04",
    heading: "Happy Ganesh Chaturthi",
    message:
      "Celebrating the birth of Lord Ganesha and the values he represents.",
    greeting: "Wishing you a blessed Ganesh Chaturthi!",
    image: "/images/events/ganesh-chaturthi.png",
  },
  {
    id: "teachers-day",
    name: "Teachers' Day",
    startDate: "09-05",
    endDate: "09-05",
    heading: "Happy Teachers' Day",
    message:
      "Honouring the educators who shape the future and inspire knowledge.",
    greeting: "Thank you for your dedication and guidance!",
    image: "/images/events/teachers-day.png",
  },
  {
    id: "onam",
    name: "Onam",
    startDate: "09-12",
    endDate: "09-14",
    heading: "Happy Onam",
    message:
      "Celebrating the harvest festival and the rich culture of Kerala.",
    greeting: "Wishing you a prosperous Onam!",
    image: "/images/events/onam.png",
  },
  {
    id: "engineers-day",
    name: "Engineers' Day",
    startDate: "09-15",
    endDate: "09-15",
    heading: "Happy Engineers' Day",
    message:
      "Celebrating the minds that turn ideas into innovation and plans into structures.",
    greeting: "Engineering a better tomorrow.",
    image: "/images/events/engineers-day.png",
  },
  {
    id: "gandhi-jayanti",
    name: "Gandhi Jayanti",
    startDate: "10-02",
    endDate: "10-02",
    heading: "Gandhi Jayanti",
    message:
      "Remembering the values of truth, peace and unity.",
    greeting: "Be the change you wish to see.",
    image: "/images/events/gandhi-jayanti.png",
  },
  {
    id: "Navaratri",
    name: "Navaratri",
    startDate: "10-03",
    endDate: "10-08",
    heading: "Happy Navaratri",
    message:
      "Celebrating the victory of good over evil and the divine feminine power.",
    greeting: "Wishing you a blessed Navaratri!",
    image: "/images/events/navaratri.png",
  },
  {
    id: "Vijayadashami Dasara",
    name: "Vijayadashami / Dasara",
    startDate: "10-09",
    endDate: "10-12",
    heading: "Happy Vijayadashami / Dasara",
    message:
      "Celebrating the victory of good over evil and the divine feminine power.",
    greeting: "Wishing you a blessed Vijayadashami / Dasara!",
    image: "/images/events/vijayadashami-dasara.png",
  },
  {
    id: "Deepavali",
    name: "Deepavali",
    startDate: "10-28",
    endDate: "10-30",
    heading: "Happy Deepavali",
    message:
      "Celebrating the festival of lights and the victory of good over evil.",
    greeting: "Wishing you a blessed Deepavali!",
    image: "/images/events/deepavali.png",
  },
  {
    id: "karnataka-rajyotsava",
    name: "Karnataka Rajyotsava",
    startDate: "11-01",
    endDate: "11-30",
    heading: "ಶುಭ ಕರ್ನಾಟಕ ರಾಜ್ಯೋತ್ಸವ",
    message:
      "Celebrating the pride, culture and heritage of Karnataka.",
    greeting: "ನಮ್ಮ ಹೆಮ್ಮೆ ನಮ್ಮ ಕರ್ನಾಟಕ!",
    image: "/images/events/karnataka-rajyotsava.png",
  },
  {
    id: "children-day",
    name: "Children's Day",
    startDate: "11-14",
    endDate: "11-14",
    heading: "Happy Children's Day",
    message:
      "Celebrating the joy and innocence of children.",
    greeting: "Wishing our little ones a wonderful Children's Day!",
    image: "/images/events/children-day.png",
  },
  {
    id: "National Farmers Day",
    name: "National Farmers Day",
    startDate: "12-23",
    endDate: "12-23",
    heading: "National Farmers Day",
    message:
      "Celebrating the contributions of farmers to the nation's economy and food security.",
    greeting: "Wishing our farmers a happy National Farmers Day!",
    image: "/images/events/national-farmers-day.png",
  },
  {
    id: "christmas",
    name: "MBS Wishes You",
    startDate: "12-24",
    endDate: "12-26",
    heading: "Merry Christmas!",
    message:
      "May this festive season bring peace, happiness and new beginnings to you and your family.",
    greeting: "Season's Greetings from MBS Constructions!",
    image: "/images/events/christmas.png",
  },
];
