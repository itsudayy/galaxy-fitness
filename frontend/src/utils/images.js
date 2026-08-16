function unsplash(id, w = 1600, q = 80) {
  return `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=${q}`;
}

export const IMAGES = {
  authBg: unsplash("photo-1517836357463-d25dfeac3438", 1600),
  heroWorkout: unsplash("photo-1526506118085-60ce8714f8c5", 2000),
  heroLifting: unsplash("photo-1605296867304-46d5465a13f1", 2000),
  gymEquipment: unsplash("photo-1581009146145-b5ef050c2e1e", 1600),
  gymInterior: unsplash("photo-1550345332-09e3ac987658", 1600),
  trainer1: unsplash("photo-1648542036561-e1d66a5ae2b1", 900),
  trainer2: unsplash("photo-1738523686534-7055df5858d6", 900),
  trainer3: unsplash("photo-1738523687459-963f3fb56522", 900),
  trainer4: unsplash("photo-1704223523381-bb976da90793", 900),
  groupClass1: unsplash("photo-1607962837359-5e7e89f86776", 1600),
  groupClass2: unsplash("photo-1591258370814-01609b341790", 1600),
  groupClass3: unsplash("photo-1554284126-aa88f22d8b74", 1600),
  groupClass4: unsplash("photo-1517130038641-a774d04afb3c", 1600),

  heroSlide1: unsplash("photo-1554284126-aa88f22d8b74", 2000),
  heroSlide2: unsplash("photo-1524594152303-9fd13543fe6e", 2000),
  heroSlide3: unsplash("photo-1518310952931-b1de897abd40", 2000),

  product1: unsplash("photo-1547919307-1ecb10702e6f", 900),
  product2: unsplash("photo-1591311630200-ffa9120a540f", 900),
  product3: unsplash("photo-1584735935682-2f2b69dff9d2", 900),
  product4: unsplash("photo-1603665409265-bdc00027c217", 900),

  athlete1: unsplash("photo-1501743411739-de52ea0ce6a0", 900),
  athlete2: unsplash("photo-1515191107209-c28698631303", 900),
  athlete3: unsplash("photo-1535725213980-3cddc939d616", 900),
  athlete4: unsplash("photo-1497561813398-8fcc7a37b567", 1600),

  ctaBand: unsplash("photo-1521338171421-f702be173d2c", 2000),

  newsLunsford: unsplash("photo-1610312856669-2cee66b2949c", 1600),
  newsClassic: unsplash("photo-1621750627159-cf77b0b91aac", 1600),
  newsBikini: unsplash("photo-1612441613100-0de8ccc0d4cd", 1600),
  newsCrossfitMen: unsplash("photo-1780398650994-9eb60bdc634a", 1600),
  newsCrossfitWomen: unsplash("photo-1785781048917-d8aabe69d069", 1600),
  newsWeightliftingA: unsplash("photo-1646492169621-d8da8016354a", 1600),
  newsWeightliftingB: unsplash("photo-1592588253414-887759037c2a", 1600),
  newsRecordA: unsplash("photo-1521804906057-1df8fdb718b7", 1600),
  newsRecordB: unsplash("photo-1534368270820-9de3d8053204", 1600),

  exploreStrength: unsplash("photo-1521805103424-d8f8430e8933", 1600),
  exploreWeightlifting: unsplash("photo-1517963879433-6ad2b056d712", 1600),
  exploreMobility: unsplash("photo-1562771379-eafdca7a02f8", 1600),
  exploreMindset: unsplash("photo-1548690312-e3b507d8c110", 1600),
};
