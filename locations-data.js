// ═══════════════════════════════════════════════════════
//  BIRD LIST J — LOCATIONS DATA
//  Edit this file to add/update birding locations.
//
//  FORMAT:
//  {
//    name: "Location Name",
//    region: "State/Region, Country",
//    photos: "filename.jpg",          <- lives in your photoss/ folder
//    description: "A paragraph about this place...",
//    iconicSpecies: ["American Robin", "Northern Cardinal"]
//      ^ these must match commonName exactly as written in data.js
//        so the site can pull each bird's photos automatically
//  }
// ═══════════════════════════════════════════════════════

const LOCATIONS = [
  {
    name: "Huntley Meadows",
    region: "Alexandria, VA, USA",
    photos: [{ file:"huntleyMarsh.JPG", caption:"The view from the boardwalk" },
            { file:"huntleyForest.JPG", caption:"The forest that the trail cuts through" },
            { file:"huntleyWater.JPG", caption:"The section with open water" },
            { file:"huntleyMudflat.JPG", caption:"Sometimes in the late summer, the open water section turns into mudflats. Here you can see egrets in the distance" }],
    description: "One of my most-visited spots and where many of my early lifers came from. The first part of the trail is through swampy woods dominated by Sweetgum and Northern Red Oak. Then there is a boardwalk that goes through marsh with cattails and Swamp Rose Mallow. There is an area of open water that turns to mudflats in the late summer; perfect for shorebirds. Finally, there is an observation tower next to a small field with a Bluebird box",
    iconicSpecies: ["Red-winged Blackbird", "Hooded Merganser"]
  },
  {
    name: "Huntley Meadows Hike & Bike",
    region: "Alexandria, VA, USA",
    photos: [{ file:"huntleyPath.JPG", caption:"The very straight path in May" },
            { file:"huntleyMeadow.JPG", caption:"The meadow early in the spring" },
            { file:"huntleyObs.JPG", caption:"The view from one of the observation decks" }],
    description: "One of my favorite places to visit. The trail is completely paved and very straight (you can look down and see the end of it from over a mile away). The trail mainly goes through swampy woodlands. There is a large meadow near the beginning that has Indigo Buntings. There are also thickets and Bigtooth Aspen stands scattered throughout the trail. The trail ends at an observation deck where you can look out at the open water of the marsh. There is also another large field near the end and a trail that goes to another observation deck. The latter trail has Prothonotary Warblers and White-eyed Vireos.",
    iconicSpecies: ["White-eyed Vireo", "Indigo Bunting"]
  },
  {
    name: "Dyke Marsh",
    region: "Alexandria, VA, USA",
    photos: [{ file:"dykeIsland.jpg", caption:"The island that has Bald Eagles perched on it often" },
            { file:"dykeMarsh.jpg", caption:"The namesake of the park: its marsh. Mainly cattails and spatterdock" },
            { file:"dykeForest.jpg", caption:"The open riparian forest that characterizes much of the trail" }],
    description: "A wooded trail right by the river. The beginning of the trail has many large trees spaced out evenly; perfect habitat for orioles. The sylvan trail then goes right by the river, providing a great view of the marsh. The islands in the distance often have Bald Eagles perched on them. Red-winged Blackbirds constantly sing. Near the end, there is an observation deck to look at the open water. There is always a Kingbird there and skinks in the wooden bridge posts. Sometimes, you can hear Sora calling early in the morning.",
    iconicSpecies: ["Eastern Warbling Vireo", "Barred Owl", "Northern Rough-winged Swallow"]
  },
  {
    name: "Meadowlark Botanical Gardens",
    region: "Vienna, VA, USA",
    photos: [{ file:"meadowlarkMeadows.jpg", caption:"The meadows that have many sparrows and finches in the winter. Filled with goldenrod, senna, and bonoset" },
            { file:"meadowlarkForest.jpg", caption:"Tall Tulip Poplars comprise the majority of the forest" },
            { file:"meadowlarkPond.jpg", caption:"A small woodland pond surrounded by reeds" }],
    description: "I used to visit this park every single week for nearly five months. It is a beautiful small park with many flowers in the Spring and Summer. Many of my early lifers came from here and has a variety of habitats, from meadow to forest to lawn to ponds.",
    iconicSpecies: ["Eastern Bluebird", "Pine Siskin"]
  },
  {
    name: "Prince William Forest Park",
    region: "Triangle, VA, USA",
    photos: [{ file:"princeScenic.jpg", caption:"The Scenic Drive in the fall" },
            { file:"princeOrenda.jpg", caption:"The North Orenda Road in the fall, with its wide trails" },
            { file:"princeCreek.jpg", caption:"The creek in the winter" }],
    description: "A large, mature piedmont forest. Going in feels like I've traveled deep into the mountains, when in reality it's only been about half an hour. Has a creek running through. The habitat is all forest, with some creekside habitat and open habitat in the parking lots. Often did the Laurel Loop and Birch Bluff trails. Recently started to go on Laurel Loop and then go on the North Orenda Road for a little bit. A nice road because it is wide and has gravel (no need to worry about ticks!)",
    iconicSpecies: ["Wood Thrush"]
  },
  {
    name: "Mason Neck State Park",
    region: "Lorton, VA, USA",
    photos: [{ file:"", caption:"" }],
    description: "A nice, large mature forest on Mason Neck, not too far away from my home. Offers riparian woodland and upland woodland habitat along with views of Belmont Bay, a sheltered bay with many diving ducks during the winter.",
    iconicSpecies: ["Ruddy Duck", "Yellow-throated Warbler"]
  },
  {
    name: "Great Falls Tavern",
    region: "Potomac, MD, USA",
    photos: [{ file:"", caption:"" }],
    description: "This stretch of the C&O Canal offers views of Great Falls. It was where I found a Painted Bunting in the dead of winter. Also has the Billy Goat Trail. Has an interesting Chestnut Oak savanna on Olmsted Island, one of only few in the world.",
    iconicSpecies: ["Painted Bunting"]
  },
  {
    name: "Patuxent Research Wildlife Refuge",
    region: "Laurel, MD, USA",
    photos: [{ file:"", caption:"" }],
    description: "A large wildlife refuge in Maryland. Has an interesting mix of habitats, almost feels like I'm in New England. Mainly mesic upland forests, but also has many lakes, marshes, and riparian woodland habitats. Also has meadows and scrub, as powerlines cut through the refuge. A nice, large park that feels like I'm in the wilderness. The only annoying thing is the constant sound of traffic, as a highway cuts through the refuge.",
    iconicSpecies: ["Pine Warbler"]
  },
  {
    name: "Neighborhood",
    region: "Seoul, South Korea",
    photos: [{ file:"", caption:"" }],
    description: "Where it all started.",
    iconicSpecies: ["Oriental Magpie", "Brown-eared Bulbul", "Large-billed Crow"]
  },
  {
    name: "Bomun Lake",
    region: "Gyeongju, Gyeongsangbuk-do, South Korea",
    photos: [{ file:"", caption:"" }],
    description: "Where it all started.",
    iconicSpecies: ["Eastern Spot-bellied Duck", "Great Cormorant"]
  },
  {
    name: "Namsan Outdoor Botanical Garden",
    region: "Seoul, South Korea",
    photos: [{ file:"", caption:"" }],
    description: "Where it all started.",
    iconicSpecies: ["Ring-necked Pheasant", "Vinous-throated Parrotbill"]
  },
  {
    name: "Olympic Forest",
    region: "Seoul, South Korea",
    photos: [{ file:"", caption:"" }],
    description: "Where it all started.",
    iconicSpecies: ["Chinese Blackbird"]
  },
  {
    name: "Shenandoah National Park",
    region: "Front Royal, VA, USA",
    photos: [{ file:"", caption:"" }],
    description: "Where it all started.",
    iconicSpecies: ["Acadian Flycatcher", "Hooded Warbler", "Kentucky Warbler"]
  },
  {
    name: "Jamaica Bay NWR",
    region: "Broad Channel, NY, USA",
    photos: [{ file:"", caption:"" }],
    description: "huge flocks of geese.",
    iconicSpecies: ["Snow Goose", "Brant"]
  },
  {
    name: "Lettuce Lake Park",
    region: "Tampa, FL, USA",
    photos: [{ file:"", caption:"" }],
    description: "Where it all started.",
    iconicSpecies: ["Black-crowned Night Heron"]
  },
  {
    name: "Grand Hyatt Tampa Bay",
    region: "Tampa, FL, USA",
    photos: [{ file:"", caption:"" }],
    description: "surprisingly good with the mudflats.",
    iconicSpecies: ["Boat-tailed Grackle", "Least Tern"]
  },
  {
    name: "Fort De Soto Park",
    region: "Tierra Verde, FL, USA",
    photos: [{ file:"", caption:"" }],
    description: "Where it all started.",
    iconicSpecies: ["Willet", "Royal Tern"]
  },
  {
    name: "Honeymoon Island State Park",
    region: "Dunedin, FL, USA",
    photos: [{ file:"", caption:"" }],
    description: "Where it all started.",
    iconicSpecies: ["American Oystercatcher", "Common Ground Dove"]
  },
  {
    name: "Occoquan Bay NWR",
    region: "Woodbridge, VA, USA",
    photos: [{ file:"", caption:"" }],
    description: "Where it all started.",
    iconicSpecies: ["Prairie Warbler", "Yellow-breasted Chat"]
  },
  {
    name: "Jug Bay Wetlands Sanctuary",
    region: "Upper Marlboro, MD, USA",
    photos: [{ file:"", caption:"" }],
    description: "Where it all started.",
    iconicSpecies: ["Prothonotary Warbler", "Orchard Oriole"]
  },
  {
    name: "Seoripul Park",
    region: "Seoul, South Korea",
    photos: [{ file:"", caption:"" }],
    description: "Where it all started.",
    iconicSpecies: ["Eurasian Jay"]
  },
  {
    name: "Odaesan National Park",
    region: "Pyeongchang-gun, Gangwon-do, South Korea",
    photos: [{ file:"", caption:"" }],
    description: "Where it all started.",
    iconicSpecies: ["Blue-and-white Flycatcher", "Varied Tit"]
  },
  {
    name: "Gyeongpo Lake",
    region: "Gangneung, Gangwon-do, South Korea",
    photos: [{ file:"", caption:"" }],
    description: "Where it all started.",
    iconicSpecies: ["Oriental Reed Warbler", "Great Egret"]
  },
  {
    name: "Gotjawal Provincial Park",
    region: "Seogwipo, Jeju-do, South Korea",
    photos: [{ file:"", caption:"" }],
    description: "Where it all started.",
    iconicSpecies: ["Japanese Bush Warbler", "Warbling White-eye"]
  },
  {
    name: "Mara-do",
    region: "Seogwipo, Jeju-do, South Korea",
    photos: [{ file:"", caption:"" }],
    description: "Where it all started.",
    iconicSpecies: ["Pleske's Grasshopper Warbler", "Pacific Swift"]
  },
  {
    name: "Ganghwa-do Mudflats",
    region: "Ganghwa-gun, Incheon, South Korea",
    photos: [{ file:"", caption:"" }],
    description: "Where it all started.",
    iconicSpecies: ["Common Greenshank", "Black-faced Spoonbill"]
  },
  {
    name: "Ganghwa-do South Fields",
    region: "Ganghwa-gun, Incheon, South Korea",
    photos: [{ file:"", caption:"" }],
    description: "Where it all started.",
    iconicSpecies: ["Eastern Cattle-Egret", "Medium Egret"]
  },
  {
    name: "Tommy Thompson Park",
    region: "Toronto, Ontario, Canada",
    photos: [{ file:"", caption:"" }],
    description: "Where it all started.",
    iconicSpecies: ["Long-tailed Duck", "Red-breasted Merganser"]
  },
  {
    name: "Presque Isle State Park",
    region: "Erie, PA, USA",
    photos: [{ file:"", caption:"" }],
    description: "Where it all started.",
    iconicSpecies: ["Common Loon"]
  },
  {
    name: "National Colonial Farm",
    region: "Accokeek, MD, USA",
    photos: [{ file:"", caption:"" }],
    description: "Where it all started.",
    iconicSpecies: ["Eastern Meadowlark", "Brown-headed Cowbird"]
  },
  {
    name: "Shohei Bridge",
    region: "Tokyo, Japan",
    photos: [{ file:"", caption:"" }],
    description: "had to include japan.",
    iconicSpecies: ["Oriental Greenfinch"]
  },
  {
    name: "Meadowood Mustang Trailhead",
    region: "Lorton, VA, USA",
    photos: [{ file:"", caption:"" }],
    description: "Where it all started.",
    iconicSpecies: ["Summer Tanager", "Eastern Meadowlark"]
  },
  {
    name: "Hammonasset Beach State Park",
    region: "New Haven, CT, USA",
    photos: [{ file:"", caption:"" }],
    description: "Where it all started.",
    iconicSpecies: ["Willow Flycatcher", "Common Tern"]
  },
  {
    name: "Wells Reserve at Laudholm",
    region: "Kennebunkport, ME, USA",
    photos: [{ file:"", caption:"" }],
    description: "Where it all started.",
    iconicSpecies: ["Piping Plover"]
  },
  {
    name: "Newbury Salt Marsh",
    region: "Newbury, MA, USA",
    photos: [{ file:"", caption:"" }],
    description: "Where it all started.",
    iconicSpecies: ["Marsh Wren"]
  },
  {
    name: "Mckee Beshers Hughes Hollow",
    region: "Poolesville, MD, USA",
    photos: [{ file:"", caption:"" }],
    description: "Where it all started.",
    iconicSpecies: ["Hooded Merganser", "Prothonotary Warbler", "Yellow-throated Vireo"]
  },
  {
    name: "Manassas Battlefield Brawner Farm",
    region: "Lorton, VA, USA",
    photos: [{ file:"", caption:"" }],
    description: "Where it all started.",
    iconicSpecies: ["Grasshopper Sparrow", "Eastern Meadowlark"]
  },
  {
    name: "Changgyeonggung Palace",
    region: "Seoul, South Korea",
    photos: [{ file:"", caption:"" }],
    description: "Where it all started.",
    iconicSpecies: ["Dollarbird"]
  },
  {
    name: "Monticello Park",
    region: "Alexandria, VA, USA",
    photos: [{ file:"", caption:"" }],
    description: "One of my most-visited spots and where several early lifers came from.",
    iconicSpecies: ["Northern Parula", "Black-throated Blue Warbler"]
  },
  {
    name: "Mason District Park",
    region: "Annandale, VA, USA",
    photos: [{ file:"", caption:"" }],
    description: "One of my most-visited spots and where several early lifers came from.",
    iconicSpecies: ["Red-breasted Nuthatch", "Pileated Woodpecker"]
  },
  {
    name: "Wakodahatchee Wetlands",
    region: "Delray Beach, FL, USA",
    photos: [{ file:"", caption:"" }],
    description: "like a zoo.",
    iconicSpecies: ["Wood Stork", "Anhinga"]
  },
  {
    name: "Crandon Park",
    region: "Key Biscane, FL, USA",
    photos: [{ file:"", caption:"" }],
    description: "great beach.",
    iconicSpecies: ["Lesser Black-backed Gull", "Royal Tern"]
  },
  {
    name: "Dolphin Mall",
    region: "Miami, FL, USA",
    photos: [{ file:"", caption:"" }],
    description: "the ponds have a lot of birds.",
    iconicSpecies: ["Common Gallinule", "Red Junglefowl"]
  },
  {
    name: "Brian Piccolo Park",
    region: "Hollywood, FL, USA",
    photos: [{ file:"", caption:"" }],
    description: "loved the vibe.",
    iconicSpecies: ["Burrowing Owl", "Loggerhead Shrike"]
  },
];
