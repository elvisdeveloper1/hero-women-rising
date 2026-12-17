import hwrLaunch01 from "../assets/images/backgrounds/hwr-launch-01.jpg";
import hwrLaunch02 from "../assets/images/backgrounds/hwr-launch-02.jpg";
import hwrLaunch03 from "../assets/images/backgrounds/hwr-launch-03.jpg";
import hwrLaunch04 from "../assets/images/backgrounds/hwr-launch-04.jpg";
import hwrLaunch05 from "../assets/images/backgrounds/hwr-launch-05.jpg";

export const launchPhotos = [
  hwrLaunch01,
  hwrLaunch02,
  hwrLaunch03,
  hwrLaunch04,
  hwrLaunch05,
];

export const backgrounds = {
  heroLaunch: hwrLaunch04,
  womenEmpowerment: hwrLaunch04,
  girlsEducation: hwrLaunch03,
  inclusiveEducation: hwrLaunch01,
  disabilityInclusion: hwrLaunch05,
  vocationalTraining: hwrLaunch02,
  womenEntrepreneurship: hwrLaunch02,
  womenLeadership: hwrLaunch04,
  communityDevelopment: hwrLaunch01,
  healthcareRehabilitation: hwrLaunch05,
  rwandaCommunity: hwrLaunch03,
};

export const backgroundCredits = launchPhotos.map((photo, index) => ({
  file: `hwr-launch-0${index + 1}.jpg`,
  source: "Supplied by HERO WOMEN RISING RWANDA",
  use: "HWR-RW launch and community photography",
}));
