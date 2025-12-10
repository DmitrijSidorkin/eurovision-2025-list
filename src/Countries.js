import daScore from "./daScore";
import kukiScore from "./kukiScore";
import uniScore from "./uniScore";

let countries = [
  {
    name: "Albania",
    flag: "al",
    link: "https://www.youtube.com/watch?v=swz_Cf1YMTg&list=PLqvxS3F727iPUkN8S1ncH29oy3w95_vzN&index=1",
  },
  {
    name: "Armenia",
    flag: "am",
    link: "https://www.youtube.com/watch?v=zySCY9ZY3Ks&list=PLqvxS3F727iPUkN8S1ncH29oy3w95_vzN&index=2",
  },
  {
    name: "Australia",
    flag: "au",
    link: "https://www.youtube.com/watch?v=_08I6mjHSLA&list=PLqvxS3F727iPUkN8S1ncH29oy3w95_vzN&index=3",
  },
  {
    name: "Austria",
    flag: "at",
    link: "https://www.youtube.com/watch?v=-ieSTNpxvio&list=PLqvxS3F727iPUkN8S1ncH29oy3w95_vzN&index=4",
  },
  {
    name: "Azerbaijan",
    flag: "az",
    link: "https://www.youtube.com/watch?v=upbiPJ9uA70&list=PLqvxS3F727iPUkN8S1ncH29oy3w95_vzN&index=5",
  },
  {
    name: "Belgium",
    flag: "be",
    link: "https://www.youtube.com/watch?v=ScupiVTosHU&list=PLqvxS3F727iPUkN8S1ncH29oy3w95_vzN&index=6",
  },
  {
    name: "Croatia",
    flag: "hr",
    link: "https://www.youtube.com/watch?v=ie_v6qGCc5w&list=PLqvxS3F727iPUkN8S1ncH29oy3w95_vzN&index=7",
  },
  {
    name: "Cyprus",
    flag: "cy",
    link: "https://www.youtube.com/watch?v=rbfQqWyqgJw&list=PLqvxS3F727iPUkN8S1ncH29oy3w95_vzN&index=8",
  },
  {
    name: "Czechia",
    flag: "cz",
    link: "https://www.youtube.com/watch?v=Hm8CIICKAJU&list=PLqvxS3F727iPUkN8S1ncH29oy3w95_vzN&index=9&t=25s",
  },
  {
    name: "Denmark",
    flag: "dk",
    link: "https://www.youtube.com/watch?v=rmaisz6F4sg&list=PLqvxS3F727iPUkN8S1ncH29oy3w95_vzN&index=10",
  },
  {
    name: "Estonia",
    flag: "ee",
    link: "https://www.youtube.com/watch?v=5MS_Fczs_98&list=PLqvxS3F727iPUkN8S1ncH29oy3w95_vzN&index=11",
  },
  {
    name: "Finland",
    flag: "fi",
    link: "https://www.youtube.com/watch?v=PFWtYcKb7C8&list=PLqvxS3F727iPUkN8S1ncH29oy3w95_vzN&index=12",
  },
  {
    name: "France",
    flag: "fr",
    link: "https://www.youtube.com/watch?v=sOziXY8Noyc&list=PLqvxS3F727iPUkN8S1ncH29oy3w95_vzN&index=13",
  },
  {
    name: "Georgia",
    flag: "ge",
    link: "https://www.youtube.com/watch?v=c3wu0dUNd4c&list=PLqvxS3F727iPUkN8S1ncH29oy3w95_vzN&index=14",
  },
  {
    name: "Germany",
    flag: "de",
    link: "https://www.youtube.com/watch?v=OLotnekiQ7k&list=PLqvxS3F727iPUkN8S1ncH29oy3w95_vzN&index=15",
  },
  {
    name: "Greece",
    flag: "gr",
    link: "https://www.youtube.com/watch?v=aDiq8J9h6vQ&list=PLqvxS3F727iPUkN8S1ncH29oy3w95_vzN&index=16",
  },
  {
    name: "Iceland",
    flag: "is",
    link: "https://www.youtube.com/watch?v=s9P83Nl6D1M&list=PLqvxS3F727iPUkN8S1ncH29oy3w95_vzN&index=17",
  },
  {
    name: "Ireland",
    flag: "ie",
    link: "https://www.youtube.com/watch?v=cZnusVb7yjs&list=PLqvxS3F727iPUkN8S1ncH29oy3w95_vzN&index=18&t=19s",
  },
  {
    name: "Israel",
    flag: "il",
    link: "https://www.youtube.com/watch?v=Q3BELu4z6-U&list=PLqvxS3F727iPUkN8S1ncH29oy3w95_vzN&index=19",
  },
  {
    name: "Italy",
    flag: "it",
    link: "https://www.youtube.com/watch?v=-Alz9MnqyZI&list=PLqvxS3F727iPUkN8S1ncH29oy3w95_vzN&index=20&t=50s",
  },
  {
    name: "Latvia",
    flag: "lv",
    link: "https://www.youtube.com/watch?v=RKw0OCgPV3s&list=PLqvxS3F727iPUkN8S1ncH29oy3w95_vzN&index=21",
  },
  {
    name: "Lithuania",
    flag: "lt",
    link: "https://www.youtube.com/watch?v=at1jUGRBRig&list=PLqvxS3F727iPUkN8S1ncH29oy3w95_vzN&index=22",
  },
  {
    name: "Luxembourg",
    flag: "lu",
    link: "https://www.youtube.com/watch?v=nXVx16lhpVU&list=PLqvxS3F727iPUkN8S1ncH29oy3w95_vzN&index=23",
  },
  {
    name: "Malta",
    flag: "mt",
    link: "https://www.youtube.com/watch?v=sLVSwfRRvMA&list=PLqvxS3F727iPUkN8S1ncH29oy3w95_vzN&index=24",
  },
  {
    name: "Montenegro",
    flag: "me",
    link: "https://www.youtube.com/watch?v=-E9O8oskzFA&list=PLqvxS3F727iPUkN8S1ncH29oy3w95_vzN&index=25",
  },
  {
    name: "Netherlands",
    flag: "nl",
    link: "https://www.youtube.com/watch?v=hEHwr5k9pd0&list=PLqvxS3F727iPUkN8S1ncH29oy3w95_vzN&index=26&t=19s",
  },
  {
    name: "Norway",
    flag: "no",
    link: "https://www.youtube.com/watch?v=pUjWzQ671MQ&list=PLqvxS3F727iPUkN8S1ncH29oy3w95_vzN&index=27",
  },
  {
    name: "Poland",
    flag: "pl",
    link: "https://www.youtube.com/watch?v=3kTsiKE7AWw&list=PLqvxS3F727iPUkN8S1ncH29oy3w95_vzN&index=28",
  },
  {
    name: "Portugal",
    flag: "pt",
    link: "https://www.youtube.com/watch?v=Zoaz-3ZHT8I&list=PLqvxS3F727iPUkN8S1ncH29oy3w95_vzN&index=29",
  },
  {
    name: "San Marino",
    flag: "sm",
    link: "https://www.youtube.com/watch?v=Le3WpaLYRvE&list=PLqvxS3F727iPUkN8S1ncH29oy3w95_vzN&index=30",
  },
  {
    name: "Serbia",
    flag: "rs",
    link: "https://www.youtube.com/watch?v=18BCbtvDcag&list=PLqvxS3F727iPUkN8S1ncH29oy3w95_vzN&index=31",
  },
  {
    name: "Slovenia",
    flag: "si",
    link: "https://www.youtube.com/watch?v=GT1YhfRpq3Q&list=PLqvxS3F727iPUkN8S1ncH29oy3w95_vzN&index=32&t=19s",
  },
  {
    name: "Spain",
    flag: "es",
    link: "https://www.youtube.com/watch?v=BvVxhbCW9rw&list=PLqvxS3F727iPUkN8S1ncH29oy3w95_vzN&index=33&t=10s",
  },
  {
    name: "Sweden",
    flag: "se",
    link: "https://www.youtube.com/watch?v=QOehBj0nCMU&list=PLqvxS3F727iPUkN8S1ncH29oy3w95_vzN&index=34",
  },
  {
    name: "Switzerland",
    flag: "ch",
    link: "https://www.youtube.com/watch?v=dGX54zRExR8&list=PLqvxS3F727iPUkN8S1ncH29oy3w95_vzN&index=35",
  },
  {
    name: "Ukraine",
    flag: "ua",
    link: "https://www.youtube.com/watch?v=JY0jqZByuoc&list=PLqvxS3F727iPUkN8S1ncH29oy3w95_vzN&index=36",
  },
  {
    name: "United Kingdom",
    flag: "gb",
    link: "https://www.youtube.com/watch?v=-hu6R3ZnOdY&list=PLqvxS3F727iPUkN8S1ncH29oy3w95_vzN&index=37",
  },
];

countries.forEach((c) => {
  c.daScore = daScore[c.name];
  c.kukiScore = kukiScore[c.name];
  c.uniScore = uniScore[c.name];
  c.avgScore = Number(((c.daScore + c.kukiScore + c.uniScore) / 3).toFixed(2));
  c.bestScore = Math.min(c.daScore, c.uniScore, c.kukiScore);
});

countries.sort((a, b) => {
  if (a.avgScore !== b.avgScore) {
    return b.avgScore - a.avgScore;
  } else {
    if (a.bestScore !== b.bestScore) {
      return b.bestScore - a.bestScore;
    }
  }
  return a.name.localeCompare(b.name);
});

export default countries;
