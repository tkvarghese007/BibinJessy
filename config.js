// Edit wedding details and photos here. Colours are at the top of style.css.
const WEDDING = {
  groom: { name: "Bibin Bobachan", first: "Bibin", role: "The Groom",
    lines: ["S/o. Bobachan O. & Aleyamma Bobachan", "Pallipadinjattethil,", "Canal Jn, Karavaloor, Punalur."] },
  bride: { name: "Jessy Joy", first: "Jessy", role: "The Bride",
    lines: ["D/o. C.K. Joymon & Aleyamma P.C.", "Vellaplackal House, Musavari, Punalur."] },
  date: "10 January 2027",
  startsAt: "2027-01-10T11:30:00+05:30", // used by the countdown
  events: [
    { title: "Wedding Ceremony", time: "11:30 AM",
      venue: "St. George Orthodox Church", place: "Canal Jn, Karavaloor",
      map: "https://www.google.com/maps/search/?api=1&query=St.+George+Orthodox+Church+Karavaloor&query_place_id=ChIJTb0iJA92BjsRWg4pSVZxQe0" },
    { title: "Reception", time: "",
      venue: "Koyipuram Auditorium", place: "Karavaloor",
      map: "https://www.google.com/maps/search/?api=1&query=Koyipuram+Auditorium+Karavaloor&query_place_id=ChIJ3_irhHN2BjsRrmXmNo_yYgM" }
  ],
  compliments: "Bincy Bobachan",
  music: "music/hridayathin-niramayi.mp3", // background music, loops; the file begins at 0:15 of the song
  heroPhoto: "01876",
  // Gallery order. The first photo is shown large.
  gallery: ["01876","02422","00826","01943","02441","01992","01886","00782","02302","01865"]
};
