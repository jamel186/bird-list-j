// ═══════════════════════════════════════════════════════
//  BIRD LIST J — SHARED DATA
//  Edit this file to add/update birds.
//  All pages on the site read from this one file.
//
//  PHOTOS FORMAT:
//  Each photo is an object with a file name and optional caption.
//  Example:
//    photos: [
//      { file: "robin-1.jpg", caption: "Male in the backyard, April 2018" },
//      { file: "robin-2.jpg", caption: "Juvenile in August" }
//    ]
//  No caption? Just leave it blank:
//    { file: "robin-1.jpg", caption: "" }
//  No photos yet? Leave the array empty:
//    photos: []
// ═══════════════════════════════════════════════════════

const BIRDS = [
  {
    commonName: "Wood Stork",
    scientificName: "Mycteria americana",
    dateFirstSeen: "2026-12-24",
    location: "Wakodahatchee Wetlands, FL, USA",
    habitat: ["marsh"],
    notes: "Uncommon, but can be seen at Huntley & Meadowlark, especially in the fall",
    photos: [{ file: "blackDuck.JPG", caption: "In Holly Tree, backyard" }],
    videoUrl: ""
  },
  {
    commonName: "Common Gallinule",
    scientificName: "Gallinula galeata",
    dateFirstSeen: "2026-12-24",
    location: "Wakodahatchee Wetlands, FL, USA",
    habitat: ["marsh"],
    notes: "Uncommon, but can be seen at Huntley & Meadowlark, especially in the fall",
    photos: [{ file: "blackDuck.JPG", caption: "In Holly Tree, backyard" }],
    videoUrl: ""
  },
  {
    commonName: "Gray-headed Swamphen",
    scientificName: "Porphyrio poliocephalus",
    dateFirstSeen: "2026-12-24",
    location: "Wakodahatchee Wetlands, FL, USA",
    habitat: ["marsh"],
    notes: "Uncommon, but can be seen at Huntley & Meadowlark, especially in the fall",
    photos: [{ file: "blackDuck.JPG", caption: "In Holly Tree, backyard" }],
    videoUrl: ""
  },
  {
    commonName: "Glossy Ibis",
    scientificName: "Plegadis falcinellus",
    dateFirstSeen: "2026-12-24",
    location: "Wakodahatchee Wetlands, FL, USA",
    habitat: ["marsh"],
    notes: "Uncommon, but can be seen at Huntley & Meadowlark, especially in the fall",
    photos: [{ file: "blackDuck.JPG", caption: "In Holly Tree, backyard" }],
    videoUrl: ""
  },
  {
    commonName: "Black-bellied Whistling-Duck",
    scientificName: "Dendrocygna autumnalis",
    dateFirstSeen: "2026-12-24",
    location: "Wakodahatchee Wetlands, FL, USA",
    habitat: ["marsh"],
    notes: "Uncommon, but can be seen at Huntley & Meadowlark, especially in the fall",
    photos: [{ file: "blackDuck.JPG", caption: "In Holly Tree, backyard" }],
    videoUrl: ""
  },
  {
    commonName: "White-winged Dove",
    scientificName: "Zenaida asiatica",
    dateFirstSeen: "2026-12-24",
    location: "Wakodahatchee Wetlands, FL, USA",
    habitat: ["Open field", "Urban"],
    notes: "Uncommon, but can be seen at Huntley & Meadowlark, especially in the fall",
    photos: [{ file: "blackDuck.JPG", caption: "In Holly Tree, backyard" }],
    videoUrl: ""
  },
  {
    commonName: "Mottled Duck",
    scientificName: "Anas fulvigula",
    dateFirstSeen: "2026-12-24",
    location: "S US Hwy 441 near Loxahatchee, FL, USA",
    habitat: ["marsh", "river"],
    notes: "Uncommon, but can be seen at Huntley & Meadowlark, especially in the fall",
    photos: [{ file: "blackDuck.JPG", caption: "In Holly Tree, backyard" }],
    videoUrl: ""
  },
  {
    commonName: "Egyptian Goose",
    scientificName: "Alopochen aegyptiaca",
    dateFirstSeen: "2026-12-25",
    location: "Tropical Park, FL, USA",
    habitat: ["lake", "urban"],
    notes: "Uncommon, but can be seen at Huntley & Meadowlark, especially in the fall",
    photos: [{ file: "blackDuck.JPG", caption: "In Holly Tree, backyard" }],
    videoUrl: ""
  },
  {
    commonName: "Muscovy Duck",
    scientificName: "Cairina moschata",
    dateFirstSeen: "2026-12-25",
    location: "Tropical Park, FL, USA",
    habitat: ["lake", "urban"],
    notes: "Uncommon, but can be seen at Huntley & Meadowlark, especially in the fall",
    photos: [{ file: "blackDuck.JPG", caption: "In Holly Tree, backyard" }],
    videoUrl: ""
  },
  {
    commonName: "Eurasian-collared Dove",
    scientificName: "Streptopelia decaocto",
    dateFirstSeen: "2026-12-25",
    location: "Tropical Park, FL, USA",
    habitat: ["urban"],
    notes: "Uncommon, but can be seen at Huntley & Meadowlark, especially in the fall",
    photos: [{ file: "blackDuck.JPG", caption: "In Holly Tree, backyard" }],
    videoUrl: ""
  },
  {
    commonName: "White-crowned Pigeon",
    scientificName: "Patagioenas leucocephala",
    dateFirstSeen: "2026-12-25",
    location: "Dolphin Mall, FL, USA",
    habitat: ["Open woods", "urban"],
    notes: "Uncommon, but can be seen at Huntley & Meadowlark, especially in the fall",
    photos: [{ file: "blackDuck.JPG", caption: "In Holly Tree, backyard" }],
    videoUrl: ""
  },
  {
    commonName: "Red Junglefowl",
    scientificName: "Gallus gallus",
    dateFirstSeen: "2026-12-25",
    location: "Dolphin Mall, FL, USA",
    habitat: ["urban"],
    notes: "Uncommon, but can be seen at Huntley & Meadowlark, especially in the fall",
    photos: [{ file: "blackDuck.JPG", caption: "In Holly Tree, backyard" }],
    videoUrl: ""
  },
  {
    commonName: "Indian Peafowl",
    scientificName: "Pavo cristatus",
    dateFirstSeen: "2026-12-26",
    location: "Crandon Park, FL, USA",
    habitat: ["urban"],
    notes: "Uncommon, but can be seen at Huntley & Meadowlark, especially in the fall",
    photos: [{ file: "blackDuck.JPG", caption: "In Holly Tree, backyard" }],
    videoUrl: ""
  },
  {
    commonName: "Lesser Black-backed Gull",
    scientificName: "Larus fuscus",
    dateFirstSeen: "2026-12-26",
    location: "Crandon Park, FL, USA",
    habitat: ["beach", "coast"],
    notes: "Uncommon, but can be seen at Huntley & Meadowlark, especially in the fall",
    photos: [{ file: "blackDuck.JPG", caption: "In Holly Tree, backyard" }],
    videoUrl: ""
  },
  {
    commonName: "Bonaparte's Gull",
    scientificName: "Chroicocephalus philadelphia",
    dateFirstSeen: "2026-12-26",
    location: "Crandon Park, FL, USA",
    habitat: ["beach", "coast", "river"],
    notes: "Uncommon, but can be seen at Huntley & Meadowlark, especially in the fall",
    photos: [{ file: "blackDuck.JPG", caption: "In Holly Tree, backyard" }],
    videoUrl: ""
  },
  {
    commonName: "Loggerhead Shrike",
    scientificName: "Lanius ludovicianus",
    dateFirstSeen: "2026-12-26",
    location: "Crandon Park, FL, USA",
    habitat: ["open field"],
    notes: "Uncommon, but can be seen at Huntley & Meadowlark, especially in the fall",
    photos: [{ file: "blackDuck.JPG", caption: "In Holly Tree, backyard" }],
    videoUrl: ""
  },
  {
    commonName: "Burrowing Owl",
    scientificName: "Athene cunicularia",
    dateFirstSeen: "2026-12-26",
    location: "Brian Piccolo Park, FL, USA",
    habitat: ["open field"],
    notes: "Uncommon, but can be seen at Huntley & Meadowlark, especially in the fall",
    photos: [{ file: "blackDuck.JPG", caption: "In Holly Tree, backyard" }],
    videoUrl: ""
  },
  {
    commonName: "Monk Parakeet",
    scientificName: "Myiopsitta monachus",
    dateFirstSeen: "2026-12-26",
    location: "Brian Piccolo Park, FL, USA",
    habitat: ["urban"],
    notes: "Uncommon, but can be seen at Huntley & Meadowlark, especially in the fall",
    photos: [{ file: "blackDuck.JPG", caption: "In Holly Tree, backyard" }],
    videoUrl: ""
  },
  {
    commonName: "Blackburnian Warbler",
    scientificName: "Setophaga fusca",
    dateFirstSeen: "2026-09-05",
    location: "Mason District Park, VA, USA",
    habitat: ["forest"],
    notes: "Uncommon, but can be seen at Huntley & Meadowlark, especially in the fall",
    photos: [{ file: "blackDuck.JPG", caption: "In Holly Tree, backyard" }],
    videoUrl: ""
  },
  {
    commonName: "American Black Duck",
    scientificName: "Anas rubripes",
    dateFirstSeen: "2020-11-22",
    location: "Meadowlark Botanical Gardens, VA, USA",
    habitat: ["marsh"],
    notes: "Uncommon, but can be seen at Huntley & Meadowlark, especially in the fall",
    photos: [{ file: "blackDuck.JPG", caption: "In Holly Tree, backyard" }],
    videoUrl: ""
  },
  {
    commonName: "Rusty Blackbird",
    scientificName: "Euphagus carolinus",
    dateFirstSeen: "2021-03-21",
    location: "Huntley Meadows, VA, USA",
    habitat: ["swamp"],
    notes: "Uncommon. Present in small flocks in places like Huntley Meadows in the winter. Has a distinct, rusty hinge like call.",
    photos: [{ file: "rusty.JPG", caption: "Calling in a tree by the marsh" }],
    videoUrl: ""
  },
  {
    commonName: "Cooper's Hawk",
    scientificName: "Astur cooperii",
    dateFirstSeen: "2021-10-10",
    location: "Huntley Meadows, VA, USA",
    habitat: ["forest", "urban"],
    notes: "Uncommon. They are much more conspicuous when it is snowing in my experience. Have seen a few in the neighborhood and in places like Huntley Meadows.",
    photos: [{ file: "cooper.JPG", caption: "On an electrical pole while snowing" }],
    videoUrl: ""
  },
  {
    commonName: "Common Merganser",
    scientificName: "Mergus merganser",
    dateFirstSeen: "2021-02-27",
    location: "Kennilworth Aquatic Gardens, DC, USA",
    habitat: ["marsh", "river"],
    notes: "Uncommon on rivers and in marshes during the winter. Have only seen a couple at Kennilworth. The bright red bill is distinctive.",
    photos: [{ file: "commonMerganser.JPG", caption: "A flock resting on the edge of the water" }],
    videoUrl: ""
  },
  {
    commonName: "Pied-billed Grebe",
    scientificName: "Podilymbus podiceps",
    dateFirstSeen: "2021-03-06",
    location: "Dyke Marsh, VA, USA",
    habitat: ["marsh", "river"],
    notes: "Uncommon in the area. A small grebe with a distinctive band on the bill. Hangs out in the river and in marshes during the winter",
    photos: [{ file: "piedBill.JPG", caption: "Floating on the river" }],
    videoUrl: ""
  },
  {
    commonName: "Brown Thrasher",
    scientificName: "Toxostoma rufum",
    dateFirstSeen: "2021-03-29",
    location: "National Arboretum, DC, USA",
    habitat: ["scrub"],
    notes: "Uncommon. Differentiated from Mockingbirds and Catbirds by its song that repeats phrases only twice. An early migrant, usually coming in February and March.",
    photos: [{ file: "thrasher.JPG", caption: "On the ground flipping over leaves for food" }],
    videoUrl: ""
  },
  {
    commonName: "Field Sparrow",
    scientificName: "Spizella pusilla",
    dateFirstSeen: "2021-03-29",
    location: "National Arboretum, DC, USA",
    habitat: ["meadow"],
    notes: "Common in large meadows during the summer, where it sings its bouncing ball song. In the winter, it is found in any small field.",
    photos: [{ file: "fieldSparrow.JPG", caption: "Singing its bouncing ball song on a seedhead" }],
    videoUrl: ""
  },
  {
    commonName: "Nashville Warbler",
    scientificName: "Leiothlypis ruficapilla",
    dateFirstSeen: "2021-03-29",
    location: "National Arboretum, DC, USA",
    habitat: ["forest"],
    notes: "An uncommon migrant in the spring. Becomes more common in the fall. It has a two parted song and a yellow belly with a white eye-ring.",
    photos: [{ file: "nashville.JPG", caption: "Feeding in a low tree" }],
    videoUrl: ""
  },
  {
    commonName: "Double-crested Cormorant",
    scientificName: "Nannopterum auritum",
    dateFirstSeen: "2020-08-08",
    location: "Dyke Marsh, VA, USA",
    habitat: ["river", "open water", "ocean"],
    notes: "Very common in rivers and other open waters, both freshwater and saltwater. Frequently found drying its wings on posts sticking out of the water.",
    photos: [{ file: "doubleCormorant.JPG", caption: "Resting on a post. Note its orange throat patch and almost iridescent feathers." }],
    videoUrl: ""
  },
  {
    commonName: "American Goldfinch",
    scientificName: "Spinus tristis",
    dateFirstSeen: "2020-07-25",
    location: "Anacostia Park, DC, USA",
    habitat: ["meadow"],
    notes: "Common in all types of open habitats with seeds. Its potato-chip call can be heard throughout winter, and its warbling song can be heard all spring. A striking bird in the summer, it turns a more muted yellow in the winter.",
    photos: [{ file: "goldfinch.JPG", caption: "First photo of Goldfinch. Male eating a thistle during the late summer. Shows its affinity for seeds" }],
    videoUrl: ""
  },
  {
    commonName: "King Rail",
    scientificName: "Rallus elegans",
    dateFirstSeen: "2024-12-25",
    location: "Huntley Meadows, VA, USA",
    habitat: ["marsh"],
    notes: "Uncommon. Saw once at Huntley Meadows, quietly skulking under the reeds. Got a brief glimpse of the bird and its distinctive black rump but was unable to capture a photo.",
    photos: [],
    videoUrl: ""
  },
  {
    commonName: "Mississippi Kite",
    scientificName: "Ictinia mississippiensis",
    dateFirstSeen: "2024-07-12",
    location: "Green Spring Gardens, VA, USA",
    habitat: ["open field"],
    notes: "Saw once flying over Green Spring Gardens. I belive that there is a breeding pair nearby.",
    photos: [],
    videoUrl: ""
  },
  {
    commonName: "Veery",
    scientificName: "Catharus fuscescens",
    dateFirstSeen: "2022-04-30",
    location: "Mason Neck State Park, VA, USA",
    habitat: ["forest"],
    notes: "Have only seen once. The song is quite distinctive, almost flute-like",
    photos: [{ file: "veery.JPG", caption: "Sitting in a Holly tree after singing its ethereal song" }],
    videoUrl: ""
  },
  {
    commonName: "Chipping Sparrow",
    scientificName: "Spizella passerina",
    dateFirstSeen: "2020-10-24",
    location: "Meadowlark Botanical Gardens, VA, USA",
    habitat: ["meadow"],
    notes: "A common sparrow on lawns and near open areas. Constantly sings its dry trill throughout the summer.",
    photos: [{ file: "chipping.JPG", caption: "Singing at the top of a tree on an April morning" }],
    videoUrl: ""
  },
  {
    commonName: "Hairy Woodpecker",
    scientificName: "Leuconotopicus villosus",
    dateFirstSeen: "2020-10-31",
    location: "Prince William Forest Park, VA, USA",
    habitat: ["forest"],
    notes: "Uncommon. Looks very similar to Downy, except has a longer bill relative to head and is larger. A bit more solitary",
    photos: [{ file: "hairy.JPG", caption: "Notice the bill that is as long as its head." }],
    videoUrl: ""
  },
   {
    commonName: "Red-headed Woodpecker",
    scientificName: "Melanerpes erythrocephalus",
    dateFirstSeen: "2020-10-31",
    location: "Huntley Meadows, VA, USA",
    habitat: ["open woods"],
    notes: "Uncommon in open woodlands and forest edges. Seen every year during the winter in Huntley Meadows. A very colorful woodpecker. Sounds like a high-pitched Red-bellied Woodpecker",
    photos: [{ file: "redHeaded.JPG", caption: "Note the bright red head" }],
    videoUrl: ""
  },
  {
    commonName: "Hermit Thrush",
    scientificName: "Catharus guttatus",
    dateFirstSeen: "2020-10-31",
    location: "Prince William Forest Park, VA, USA",
    habitat: ["forest"],
    notes: "Uncommon winter migrant in the area. Frequents larger forests and associates with Chickadee flocks.",
    photos: [{ file: "hermit.JPG", caption: "Sitting in a low tree" }],
    videoUrl: ""
  },
  {
    commonName: "Eastern Meadowlark",
    scientificName: "Sturnella magna",
    dateFirstSeen: "2023-06-10",
    location: "National Colonial Farm, MD, USA",
    habitat: ["open field"],
    notes: "Quite common in the right habitat. Only lives in large, open fields with a few trees as perches. Sings its melancholy whistles from the tops of those trees",
    photos: [{ file: "meadowlark.JPG", caption: "Singing its melancholy song at the top of the tree" }],
    videoUrl: ""
  },
  {
    commonName: "Oriental Greenfinch",
    scientificName: "Chloris sinica",
    dateFirstSeen: "2023-06-10",
    location: "Shohei Bridge, Tokyo, Japan",
    habitat: ["forest", "urban"],
    notes: "Supposedly quite common in East Asia. I was on a trip to Japan and walking near Akihabara when I heard the calls of this bird. I looked in a nearby tree and saw a pair fly out.",
    photos: [{ file: "greenfinch.JPG", caption: "Taken on my phone. Feeding in the tree." }],
    videoUrl: ""
  },
  {
    commonName: "Cape May Warbler",
    scientificName: "Setophaga tigrina",
    dateFirstSeen: "2023-05-06",
    location: "Prince William Forest Park, VA, USA",
    habitat: ["open woods"],
    notes: "A warbler that sings a high pitched song. Common in low trees in migration season, especially in Hollies. Can feed on nectar using its semi-tubular tongue",
    photos: [{ file: "capeMay.JPG", caption: "I believe it was feeding on Holly flowers in bloom. A very pretty bird" }],
    videoUrl: ""
  },
  {
    commonName: "Rose-breasted Grosbeak",
    scientificName: "Pheucticus ludovicianus",
    dateFirstSeen: "2023-05-06",
    location: "Prince William Forest Park, VA, USA",
    habitat: ["open woods"],
    notes: "A striking bird with a sweet song. Common in open woods during migration. Has a call note that sounds like shoes squeaking on gym floors.",
    photos: [{ file: "roseBreast.JPG", caption: "Photographed after hearing its shoe squeak call. In open woods by a river" }],
    videoUrl: ""
  },
  {
    commonName: "White-throated Sparrow",
    scientificName: "Zonotrichia albicollis",
    dateFirstSeen: "2020-11-07",
    location: "Meadowlark Botanical Gardens, VA, USA",
    habitat: ["forest"],
    notes: "A very common sparrow during the winter. In all environments with leaf litter. Makes a distinctive seet sound and creates small flocks of around 20 birds. Some have white stripes and others have tan stripes. Interestingly, there are behavioral differences between the two morphs.",
    photos: [{ file: "whiteThroated.JPG", caption: "White striped morph on top of the snow" }],
    videoUrl: ""
  },
  {
    commonName: "Dark-eyed Junco",
    scientificName: "Junco hyemalis",
    dateFirstSeen: "2020-11-14",
    location: "Meadowlark Botanical Gardens, VA, USA",
    habitat: ["forest"],
    notes: "Very common during the winter. Its thip and Carolina Wren like trill call are distinctive. White outer tail feathers are also distinctive. The same flock comes to the same location every year.",
    photos: [{ file: "junco.JPG", caption: "Sitting in a meadow" }],
    videoUrl: ""
  },
  {
    commonName: "Carolina Chickadee",
    scientificName: "Poecile carolinensis",
    dateFirstSeen: "2020-11-15",
    location: "Meadowlark Botanical Gardens, VA, USA",
    habitat: ["forest"],
    notes: "Very common resident bird. Many birds flock around the Chickadee, especially Titmice and Nuthatches. Chickadee call is distinctive.",
    photos: [{ file: "carolinaChickadee.JPG", caption: "Feeding in a tree. Found with Titmice and Nuthatches" }],
    videoUrl: ""
  },
  {
    commonName: "Tufted Titmouse",
    scientificName: "Baeolophus bicolor",
    dateFirstSeen: "2020-11-15",
    location: "Meadowlark Botanical Gardens, VA, USA",
    habitat: ["forest"],
    notes: "Very common resident bird. Almost always associates with Chickadees. Calls are a bit harsher than Chickadees and is larger. The song is commonly heard in the early Spring.",
    photos: [{ file: "titmouse.JPG", caption: "Feeding with Chickadees in the treetops" }],
    videoUrl: ""
  },
  {
    commonName: "House Finch",
    scientificName: "Haemorhous mexicanus",
    dateFirstSeen: "2020-11-15",
    location: "Meadowlark Botanical Gardens, VA, USA",
    habitat: ["forest", "urban"],
    notes: "Very common backyard bird. Has less red compared to the Purple Finch. Sounds like a House Sparrow but is more whistled.",
    photos: [{ file: "houseFinch.JPG", caption: "Resting in brambles after feeding" }],
    videoUrl: ""
  },
  {
    commonName: "Yellow-bellied Sapsucker",
    scientificName: "Sphyrapicus varius",
    dateFirstSeen: "2020-11-21",
    location: "Meadowlark Botanical Gardens, VA, USA",
    habitat: ["forest"],
    notes: "Uncommon during the winter. Look for trees with sapsucker holes to find them. Especially favors maples and birches, although I have seen sapsucker holes in Tulip Poplars",
    photos: [{ file: "sapsucker.JPG", caption: "Medium sized woodpecker on maple" }],
    videoUrl: ""
  },
   {
    commonName: "Northern Flicker",
    scientificName: "Colaptes auratus",
    dateFirstSeen: "2020-11-21",
    location: "Meadowlark Botanical Gardens, VA, USA",
    habitat: ["forest"],
    notes: "A common woodpecker in forests and neighborhood parks. Its rolling calls echo through the woods in late winter and early spring. Interestingly feeds on the ground for ants",
    photos: [{ file: "flicker.JPG", caption: "Notice the black whisker. This indicates a male" }],
    videoUrl: ""
  },
   {
    commonName: "Cedar Waxwing",
    scientificName: "Bombycilla cedrorum",
    dateFirstSeen: "2020-11-21",
    location: "Meadowlark Botanical Gardens, VA, USA",
    habitat: ["forest", "urban"],
    notes: "Very common in winter in my neighborhood. Flocks of almost a hundred work together with Robins to eat the Holly berries and Cherries in the neighborhood. The long high-pitched calls are distinctive",
    photos: [{ file: "waxwing.JPG", caption: "Feeding in a Holly tree in my yard. Notice its waxy patches of red and yellow on the wings and tail respectively" }],
    videoUrl: ""
  },
   {
    commonName: "Pine Siskin",
    scientificName: "Spinus pinus",
    dateFirstSeen: "2020-11-21",
    location: "Meadowlark Botanical Gardens, VA, USA",
    habitat: ["meadow"],
    notes: "Uncommon during winter. Have only seen them during the Great Irruption of 2020. Hangs out with Goldfinches",
    photos: [{ file: "siskin.JPG", caption: "Feeding on a seedhead with Goldfinches" }],
    videoUrl: ""
  },
   {
    commonName: "Downy Woodpecker",
    scientificName: "Dryobates pubescens",
    dateFirstSeen: "2020-11-21",
    location: "Meadowlark Botanical Gardens, VA, USA",
    habitat: ["forest"],
    notes: "A common woodpecker that associates with Chickadee flocks. The squeaky toy calls are distinctive.",
    photos: [{ file: "downy.JPG", caption: "Small woodpecker on a suet feeder" }],
    videoUrl: ""
  },
   {
    commonName: "Red-bellied Woodpecker",
    scientificName: "Melanerpes carolinus",
    dateFirstSeen: "2020-11-22",
    location: "Meadowlark Botanical Gardens, VA, USA",
    habitat: ["forest"],
    notes: "Very common in Virginia. The rattling calls ring through all kinds of forests and neighborhood parks. Commonly associates with Chickadees.",
    photos: [{ file: "redBellied.JPG", caption: "Its red eye is striking. Complements the red mulberries" }],
    videoUrl: ""
  },
  {
    commonName: "Black Vulture",
    scientificName: "Coragyps atratus",
    dateFirstSeen: "2020-11-22",
    location: "Meadowlark Botanical Gardens, VA, USA",
    habitat: ["urban", "open field"],
    notes: "Not as common as its brother the Turkey Vulture. Seen soaring over less urban areas, with white patches only at the tips of its wings. Have seen a couple perched in trees and lightposts.",
    photos: [{ file: "blackVulture.JPG", caption: "Bad quality. Taken on a cloudy day and makes the bird look almost malevolent" }],
    videoUrl: ""
  },
  {
    commonName: "Ruby-crowned Kinglet",
    scientificName: "Corthylio calendula",
    dateFirstSeen: "2020-11-27",
    location: "Meadowlark Botanical Gardens, VA, USA",
    habitat: ["forest"],
    notes: "Common winter bird. The complex, rolling song is commonly heard in early Spring. The harsh two parted call is distinctive. The ruby crown is actually quite hard to see. Commonly flicks its wings",
    photos: [{ file: "rubyCrown.JPG", caption: "Its ruby crown is partially visible in the photo" }],
    videoUrl: ""
  },
  {
    commonName: "Golden-crowned Kinglet",
    scientificName: "Regulus satrapa",
    dateFirstSeen: "2020-11-27",
    location: "Meadowlark Botanical Gardens, VA, USA",
    habitat: ["forest"],
    notes: "Common winter bird. Sounds similar to the Brown Creeper, but usually gives call in bursts of 3-4. Commonly associates with Ruby-crowns and Chickadees. Its golden crown is hard to see",
    photos: [{ file: "goldenCrown.JPG", caption: "Feeding with Chickadees and Ruby-crowns" }],
    videoUrl: ""
  },
  {
    commonName: "Brown Creeper",
    scientificName: "Certhia americana",
    dateFirstSeen: "2020-11-28",
    location: "Meadowlark Botanical Gardens, VA, USA",
    habitat: ["forest"],
    notes: "Uncommon winter migrant. Associates with Chickadees and Nuthatches. Hard to see because it is camoflauged.",
    photos: [{ file: "creeper.JPG", caption: "Climbing upside down on a tree." }],
    videoUrl: ""
  },
  {
    commonName: "Red-shouldered Hawk",
    scientificName: "Buteo lineatus",
    dateFirstSeen: "2020-11-28",
    location: "Meadowlark Botanical Gardens, VA, USA",
    habitat: ["forest"],
    notes: "A common forest hawk. Its insistent calls are heard throughout winter woods. Blue Jay imitations are more high pitched.",
    photos: [{ file: "redShoulder.JPG", caption: "Sitting handsomely on a branch" }],
    videoUrl: ""
  },
  {
    commonName: "Pileated Woodpecker",
    scientificName: "Dryocopus pileatus",
    dateFirstSeen: "2020-11-29",
    location: "Meadowlark Botanical Gardens, VA, USA",
    habitat: ["forest"],
    notes: "A large woodpecker that looks like a chicken when flying. Surprisingly common in forests and parks. Its long, rolling calls echo through the forest.",
    photos: [{ file: "pileated.JPG", caption: "A very large bird. Notice the red whisker, which indicates a male" }],
    videoUrl: ""
  },
  {
    commonName: "Red-breasted Nuthatch",
    scientificName: "Sitta canadensis",
    dateFirstSeen: "2020-12-13",
    location: "Prince William Forest Park, VA, USA",
    habitat: ["forest"],
    notes: "Uncommon winter migrant. More common in certain years compared to others, depends on the irruption. A handsome, small bird. Its call is a more nasal version of the White-breasted call",
    photos: [{ file: "redBreasted.JPG", caption: "Feeding on pine seeds" }],
    videoUrl: ""
  },
  {
    commonName: "Swamp Sparrow",
    scientificName: "Melospiza georgiana",
    dateFirstSeen: "2020-12-29",
    location: "Huntley Meadows, VA, USA",
    habitat: ["swamp", "marsh"],
    notes: "A common sparrow in swamps and marshes. Its trilling song is commonly heard in the Spring. A handsome little russet colored bird",
    photos: [{ file: "swampSparrow.JPG", caption: "Feeding on top of the frozen water" }],
    videoUrl: ""
  },
  {
    commonName: "Ruddy Duck",
    scientificName: "Oxyura jamaicensis",
    dateFirstSeen: "2020-12-20",
    location: "Mason Neck State Park, VA, USA",
    habitat: ["forest"],
    notes: "Common winter migrant. Seen in large areas of open water, like Mason Neck. Its dark head and stiff tail are distinctive from a distance.",
    photos: [{ file: "ruddyDuck.JPG", caption: "One amongst a flock of hundreds" }],
    videoUrl: ""
  },
  {
    commonName: "Lesser Scaup",
    scientificName: "Aythya affinis",
    dateFirstSeen: "2020-12-20",
    location: "Mason Neck State Park, VA, USA",
    habitat: ["open water"],
    notes: "Common winter migrant. Seen by the hundreds in open water. Has a narrower head compared to the Greater Scaup",
    photos: [{ file: "lesserScaup.JPG", caption: "Narrower head compared to the Greater Scaup" }],
    videoUrl: ""
  },
  {
    commonName: "Greater Scaup",
    scientificName: "Aythya marila",
    dateFirstSeen: "2020-12-20",
    location: "Mason Neck State Park, VA, USA",
    habitat: ["open water"],
    notes: "Mumon winter migrant. Seen by the hundreds in open water. Has a wider head compared to the Lesser Scaup and is slightly larger",
    photos: [{ file: "greaterScaup.JPG", caption: "Flock of them floating on the water" }],
    videoUrl: ""
  },
  {
    commonName: "American Coot",
    scientificName: "Fulica americana",
    dateFirstSeen: "2020-12-20",
    location: "Mason Neck State Park, VA, USA",
    habitat: ["marsh", "open water"],
    notes: "A common bird on open bodies of water and in marshes during the winter and spring. Has huge feet and dark red eyes",
    photos: [{ file: "coot.JPG", caption: "Almost menacingly staring with its red eyes"}],
    videoUrl: ""
  },
  {
    commonName: "Redhead",
    scientificName: "Aythya americana",
    dateFirstSeen: "2020-12-20",
    location: "Mason Neck State Park, VA, USA",
    habitat: ["open water"],
    notes: "Uncommon winter migrant. Associates with rafts of Lesser and Greater Scaups. Its red head is distinctive",
    photos: [{ file: "redhead.JPG", caption: "Quality is quite interesting. However red head is distinctive" }],
    videoUrl: ""
  },
  {
    commonName: "Bufflehead",
    scientificName: "Bucephala albeola",
    dateFirstSeen: "2020-12-20",
    location: "Mason Neck State Park, VA, USA",
    habitat: ["open water"],
    notes: "Very common winter migrant. Seen by the hundreds in mixed species rafts on large, open water. Small size and white rear head patch is distinctive.",
    photos: [{ file: "bufflehead.JPG", caption: "Flock of them on the water" }],
    videoUrl: ""
  },
  {
    commonName: "Winter Wren",
    scientificName: "Troglodytes hiemalis",
    dateFirstSeen: "2020-12-30",
    location: "Pohick Bay Regional Park, VA, USA",
    habitat: ["forest"],
    notes: "Uncommon winter migrant. Seen in larger forests and migration is based on irruption. A small, deep brown bird",
    photos: [{ file: "winterWren.JPG", caption: "Sitting in a shrub by the road" }],
    videoUrl: ""
  },
  {
    commonName: "Baltimore Oriole",
    scientificName: "Icterus galbula",
    dateFirstSeen: "2020-12-25",
    location: "Dyke Marsh, VA, USA",
    habitat: ["forest"],
    notes: "A common migrant to the area. Its cheerful song is common early in migration season and it is an uncommon breeder. More commonly seen overwintering by the river.",
    photos: [{ file: "baltimoreF.JPG", caption: "Wintering in Dyke Marsh" },
            { file: "baltimoreM.JPG", caption: "Orange belly can be seen in the left of the photo" }],
    videoUrl: ""
  },
  {
    commonName: "Yellow-rumped Warbler",
    scientificName: "Setophaga coronata",
    dateFirstSeen: "2020-12-25",
    location: "Dyke Marsh, VA, USA",
    habitat: ["forest"],
    notes: "Very common during Winter and migration season. Its ritardando call is very common in the first week of May. Its sharp chek calls are common in the Winter, where it is given by flocks of many dozens of warblers. Frequents open areas with seedheads and berries.",
    photos: [{ file: "yellowRump.JPG", caption: "Male singing in the last week of April" }],
    videoUrl: ""
  },
  {
    commonName: "Ring-billed Gull",
    scientificName: "Larus delawarensis",
    dateFirstSeen: "2020-12-25",
    location: "Dyke Marsh, VA, USA",
    habitat: ["river", "coast"],
    notes: "Very common gull during the winter inland. Its ring on its bill is distinctive.",
    photos: [{ file: "ringBill.JPG", caption: "Sitting by the water" }],
    videoUrl: ""
  },
  {
    commonName: "Clapper Rail",
    scientificName: "Rallus crepitans",
    dateFirstSeen: "2021-01-02",
    location: "Huntley Meadows, VA, USA",
    habitat: ["marsh"],
    notes: "Have only seen once. It was at Huntley Meadows during the winter. Usually lives in saltmarshes. Larger and grayer than the Virginia Rail.",
    photos: [{ file: "clapper.JPG", caption: "After waiting for half an hour, it popped out of the reeds and stood at the water's edge" }],
    videoUrl: ""
  },
  {
    commonName: "Merlin",
    scientificName: "Falco columbarius",
    dateFirstSeen: "2021-01-02",
    location: "Huntley Meadows, VA, USA",
    habitat: ["marsh", "open field"],
    notes: "An uncommon winter falcon. Have only seen at Huntley Meadows, near the weather station.",
    photos: [{ file: "merlin.JPG", caption: "A handsome bird perched on a dead tree" }],
    videoUrl: ""
  },
  {
    commonName: "Sora",
    scientificName: "Porzana carolina",
    dateFirstSeen: "2021-01-18",
    location: "Huntley Meadows, VA, USA",
    habitat: ["marsh"],
    notes: "Uncommon in marshes like Huntley and Dyke. Hard to see, have to look at the reeds shaking unnaturally. Very small, about sparrow sized.",
    photos: [{ file: "sora.JPG", caption: "Skulking under the Rose Mallow bushes" }],
    videoUrl: ""
  },
  {
    commonName: "Hooded Merganser",
    scientificName: "Lophodytes cucullatus",
    dateFirstSeen: "2021-01-18",
    location: "Huntley Meadows, VA, USA",
    habitat: ["marsh"],
    notes: "A common resident bird. Commonly seen in inland marshes surrounded by trees, like Huntley. The male is striking in appearance and the female is elegant, commonly seen with a line of chicks following her in late May and June.",
    photos: [{ file: "hoodedMerg.JPG", caption: "Flock of them feeding at Huntley" }],
    videoUrl: ""
  },
  {
    commonName: "Wilson's Snipe",
    scientificName: "Gallinago delicata",
    dateFirstSeen: "2021-01-30",
    location: "Huntley Meadows, VA, USA",
    habitat: ["marsh"],
    notes: "Common winter migrant. Found in marshes probing the mud and ground for food. Hard to see at times because of camoflauge.",
    photos: [{ file: "snipe.JPG", caption: "Try to find the bird! It is in the left if you weren't able to find it." }],
    videoUrl: ""
  },
  {
    commonName: "Scarlet Tanager",
    scientificName: "Piranga olivacea",
    dateFirstSeen: "2020-09-27",
    location: "Meadowlark Botanical Gardens, VA, USA",
    habitat: ["forest"],
    notes: "A stunning bird that is common in migration and uncommon during breeding season. Its burry song sounds like a robin with a sore throat and is shorter and faster. Hangs out at the tops of trees. Surprisingly hard to spot despite being bright red.",
    photos: [{ file: "scarlet.JPG", caption: "An incandescent red bird. Luckily came down low for this photograph. Even from a distance was very noticable" },
            { file: "scarletFall.JPG", caption: "First photo of Scarlet Tanager. A fall male bird, as indicated by its yellow-green plumage" }],
    videoUrl: ""
  },
  {
    commonName: "Eastern Towhee",
    scientificName: "Pipilo erythrophthalmus",
    dateFirstSeen: "2020-09-26",
    location: "Meadowlark Botanical Gardens, VA, USA",
    habitat: ["scrub"],
    notes: "Common resident bird in the area. Associates with White-throated Sparrows during the Winter. Its drink-your-tea song is commonly heard in April and May. Lives in thick brambles and shrubs.",
    photos: [{ file: "towhee.JPG", caption: "Male on a path in the Winter" }],
    videoUrl: ""
  },
  {
    commonName: "White-breasted Nuthatch",
    scientificName: "Sitta carolinensis",
    dateFirstSeen: "2020-09-26",
    location: "Meadowlark Botanical Gardens, VA, USA",
    habitat: ["marsh"],
    notes: "Very common resident bird. Almost always associates with Chickadees. Makes its yank calls while climbing up and down trees. Caches nuts in trees, hence the name",
    photos: [{ file: "whiteBreasted.JPG", caption: "Caching nuts in a hole in a tree" }],
    videoUrl: ""
  },
   {
    commonName: "Swainson's Thrush",
    scientificName: "Catharus ustulatus",
    dateFirstSeen: "2020-09-26",
    location: "Meadowlark Botanical Gardens, VA, USA",
    habitat: ["marsh"],
    notes: "A common bird during migration. Skulks across the forest floor making its peep calls.",
    photos: [{ file: "swainson.JPG", caption: "Sitting in a low tree after skulking on the ground" }],
    videoUrl: ""
  },
  {
    commonName: "Indigo Bunting",
    scientificName: "Passerina cyanea",
    dateFirstSeen: "2021-05-08",
    location: "Huntley Meadows Hike & Bike, VA, USA",
    habitat: ["forest"],
    notes: "A striking bird of meadows. Sings constantly throughout the day during hot summer days. Depending on the angle, can look bright blue to dark purple. Often sings from dead trees",
    photos: [{ file: "indigoB.JPG", caption: "Singing in a dead tree in a meadow." }],
    videoUrl: ""
  },
  {
    commonName: "Canada Warbler",
    scientificName: "Cardellina canadensis",
    dateFirstSeen: "2021-05-08",
    location: "Huntley Meadows Hike & Bike, VA, USA",
    habitat: ["swamp"],
    notes: "Uncommon migrating bird. Heard late in the season in dense thickets and swampy areas. Has a distinctive, complex song.",
    photos: [],
    videoUrl: ""
  },
  {
    commonName: "Eastern Kingbird",
    scientificName: "Tyrannus tyrannus",
    dateFirstSeen: "2021-05-14",
    location: "Dyke Marsh, VA, USA",
    habitat: ["open field"],
    notes: "A common breeder in the area. Breeds at my school, chasing away the Ospreys that breed there as well. Has a red crown that is very hard to see.",
    photos: [{ file: "kingbird.JPG", caption: "Perched on a dead branch, waiting for flies" },
            { file: "kingbirdChick.JPG", caption: "Chicks begging for food in the parking lot of my school. Was very very loud" }],
    videoUrl: ""
  },
  {
    commonName: "Lesser Yellowlegs",
    scientificName: "Tringa flavipes",
    dateFirstSeen: "2021-05-02",
    location: "Huntley Meadows Hike & Bike, VA, USA",
    habitat: ["marsh"],
    notes: "A common marshpiper during migration. Many are found in Huntley Meadows during April and late August, usually near the muddy edges of the water.",
    photos: [{ file: "lesserYellow.JPG", caption: "Feeding on the muddy edges of the water" }],
    videoUrl: ""
  },
  {
    commonName: "Greater Yellowlegs",
    scientificName: "Tringa melanoleuca",
    dateFirstSeen: "2021-05-02",
    location: "Huntley Meadows Hike & Bike, VA, USA",
    habitat: ["marsh"],
    notes: "A common marshpiper during migration. Differs from its lesser cousin by its longer bill. Learned this from Audubon Magazine, if you imagine the bill being pushed into the bird's head, the Greater's bill would stick out of the back. A bit grotesque, but works.",
    photos: [{ file: "greaterYellow.JPG", caption: "Feeding amongst the plants in the marsh" }],
    videoUrl: ""
  },
  {
    commonName: "Solitary Sandpiper",
    scientificName: "Tringa solitaria",
    dateFirstSeen: "2021-05-02",
    location: "Huntley Meadows Hike & Bike, VA, USA",
    habitat: ["marsh"],
    notes: "A common marshpiper during migration. Always by itself, although comes at the same time as the Yellowlegs. Browner, smaller, and does not have yellow legs.",
    photos: [{ file: "solitary.JPG", caption: "Feeding in the shallows" }],
    videoUrl: ""
  },
  {
    commonName: "Great Crested Flycatcher",
    scientificName: "Myiarchus crinitus",
    dateFirstSeen: "2021-05-02",
    location: "Huntley Meadows Hike & Bike, VA, USA",
    habitat: ["forest"],
    notes: "A large flycatcher of open forests. Its wheap call is constantly heard in forests throughout the summer. Has a bright yellow belly and uses snake-skin in its cavity nests as bedding and predator deterrant.",
    photos: [{ file: "greatCrest.JPG", caption: "Sitting on a perch and sallying for flying insects. Note bright yellow belly" }],
    videoUrl: ""
  },
  {
    commonName: "Eastern Wood-pewee",
    scientificName: "Contopus virens",
    dateFirstSeen: "2021-05-29",
    location: "Prince William Forest Park, VA, USA",
    habitat: ["forest"],
    notes: "Very common breeder in the area. Its pee-a-wee song is heard throughout the summer in forests. Slightly larger than the empids and does not have an eyering.",
    photos: [{ file: "pewee.JPG", caption: "Sitting on a perch and sallying for flying insects." }],
    videoUrl: ""
  },
  {
    commonName: "Common Yellowthroat",
    scientificName: "Geothlypis trichas",
    dateFirstSeen: "2021-05-02",
    location: "Huntley Meadows Hike & Bike, VA, USA",
    habitat: ["forest"],
    notes: "Very common warbler in migration and a common breeder in the area. Breeds in marshes and forests that border right by marshes and meadows. Males are recognizable by their bandit masks and their wichity songs.",
    photos: [{ file: "yellowthroat.JPG", caption: "Sitting on a perch and was singing" }],
    videoUrl: ""
  },
  {
    commonName: "White-eyed Vireo",
    scientificName: "Vireo griseus",
    dateFirstSeen: "2021-05-08",
    location: "Huntley Meadows Hike & Bike, VA, USA",
    habitat: ["forest"],
    notes: "Common in the right places during the Spring and Summer. Frequently found in Huntley Meadow's Hike & Bike Trail, right near the end of the trail before the observation deck. Very hard to see, as it feeds deep in brambles and shrubs.",
    photos: [{ file: "whiteEyedVireo.JPG", caption: "Bit blurry, a very active little bird" }],
    videoUrl: ""
  },
  {
    commonName: "Black-throated Blue Warbler",
    scientificName: "Setophaga caerulescens",
    dateFirstSeen: "2021-05-08",
    location: "Huntley Meadows Hike & Bike, VA, USA",
    habitat: ["forest"],
    notes: "Very common during the first two or three weeks of May. Its buzzy song is distinctive. Its white wing patch on both males and females is also distinctive.",
    photos: [{ file: "blackBlue.JPG", caption: "Feeding and singing in a low tree" }],
    videoUrl: ""
  },
  {
    commonName: "Black-throated Green Warbler",
    scientificName: "Setophaga virens",
    dateFirstSeen: "2021-10-03",
    location: "Huntley Meadows Hike & Bike, VA, USA",
    habitat: ["forest"],
    notes: "A common migrating warbler during the last weeks of April and first 2 weeks of May. Its trees trees trees I love trees song is distinctive. Loves to hang out at the very top of the trees",
    photos: [{ file: "blackGreen.JPG", caption: "Feeding amongst a mixed flock of warblers during the fall" }],
    videoUrl: ""
  },
   {
    commonName: "Little Blue Heron",
    scientificName: "Egretta caerulea",
    dateFirstSeen: "2020-09-05",
    location: "Huntley Meadows, VA, USA",
    habitat: ["marsh"],
    notes: "A small heron. Juveniles show up every year in the Fall at Huntley Meadows. Common in the Southeast.",
    photos: [{ file: "littleBlue.JPG", caption: "Juvenile looking at its own reflection" }],
    videoUrl: ""
  },
  {
    commonName: "Green Heron",
    scientificName: "Butorides virescens",
    dateFirstSeen: "2020-09-05",
    location: "Huntley Meadows, VA, USA",
    habitat: ["marsh"],
    notes: "A common resident of marshes and swamps from April to October. Many are found in Huntley Meadows, hunting in the shallows and spearing small fish and crayfish.",
    photos: [{ file: "greenHeron.JPG", caption: "Resting on a snag in a cypress swamp" }],
    videoUrl: ""
  },
  {
    commonName: "Osprey",
    scientificName: "Pandion haliaetus",
    dateFirstSeen: "2020-09-05",
    location: "Huntley Meadows, VA, USA",
    habitat: ["marsh"],
    notes: "Surprisingly quite common during the Spring and Summer along the Potomac River. Many breed in riverside parks like Mason Neck and Occoquan NWR. There is a breeding pair on my school's monopole as well. Its call is a piercing chirp, surprisingly weak for its size and demeanor.",
    photos: [{ file: "osprey.JPG", caption: "On its nest by the Patuxent River. Notice how it has plastic bags in its nest" },
            { file: "ospreyNest.JPG", caption: "The nest at my school" }],
    videoUrl: ""
  },
  {
    commonName: "Great Egret",
    scientificName: "Ardea alba",
    dateFirstSeen: "2020-09-05",
    location: "Huntley Meadows, VA, USA",
    habitat: ["marsh"],
    notes: "An elegant bird of open water and marshes. It is absolutely striking during breeding season, with a green skin patch behind the bill and long plumes.",
    photos: [{ file: "greatEgret.JPG", caption: "Resting by a stream in breeding plumage in Korea" }],
    videoUrl: ""
  },
  {
    commonName: "Snow Goose",
    scientificName: "Anser caerulescens",
    dateFirstSeen: "2021-12-18",
    location: "Huntley Meadows, VA, USA",
    habitat: ["marsh"],
    notes: "The first one I found was a vagrant at Huntley Meadows. I then went to New York, where there were thousands of them overwintering. A small, bright white goose.",
    photos: [{ file: "snowGoose.JPG", caption: "A small group of them floating on the water after flying in by the thousands" }],
    videoUrl: ""
  },
      {
    commonName: "Great Horned Owl",
    scientificName: "Bubo virginianus",
    dateFirstSeen: "2021-03-12",
    location: "Fort CF Smith Park, VA, USA",
    habitat: ["forest"],
    notes: "Uncommon. I checked eBird and saw that someone reported there being a nest in a local park. I went over and did a stakeout. Eventually I was able to spot the owls off in the distance. They were very well camoflauged. I believe that was the last year those owls bred there.",
    photos: [{ file: "horned.JPG", caption: "In Holly Tree, backyard" }],
    videoUrl: ""
  },
    {
    commonName: "Barred Owl",
    scientificName: "Strix varia",
    dateFirstSeen: "2021-01-23",
    location: "Huntley Meadows, VA, USA",
    habitat: ["swamp"],
    notes: "Quite common in swamps and riparian woodlands. Their booming calls are unmistakable and very loud. There is an active nest in Dyke Marsh which many birders flock to in April. The first owl I ever saw; it was sleeping in a Redcedar tree at Huntley Meadows.",
    photos: [{ file: "bar1.JPG", caption: "In Holly Tree, backyard" },
             { file: "bar2.JPG", caption: "In Holly Tree, backyard" },
            { file: "babybar.JPG", caption: "In Holly Tree, backyard" }],
    videoUrl: ""
  },
  {
    commonName: "Green-winged Teal",
    scientificName: "Anas crecca",
    dateFirstSeen: "2021-01-23",
    location: "Huntley Meadows, VA, USA",
    habitat: ["marsh"],
    notes: "Common winter resident in places like Huntley Meadows. The smallest duck in North America, and when looking at it you can tell. A handsome little bird.",
    photos: [{ file: "greenTeal.JPG", caption: "Small flock floating in the shallows. Notice the beige rump and white stripe on the shoulder of the male" }],
    videoUrl: ""
  },
  {
    commonName: "Eastern Phoebe",
    scientificName: "Sayornis phoebe",
    dateFirstSeen: "2021-01-23",
    location: "Huntley Meadows, VA, USA",
    habitat: ["forest", "river"],
    notes: "Quite common in swamps and woods near streams and waterbodies. Its wheezy fee-bee song is heard in March and April in places like Huntley Meadows. Constantly flicks its tail",
    photos: [{ file: "phoebe.JPG", caption: "Flicking its tail in a low shrub" }],
    videoUrl: ""
  },
  {
    commonName: "Ovenbird",
    scientificName: "Seiurus aurocapilla",
    dateFirstSeen: "2021-05-01",
    location: "Prince William Forest Park, VA, USA",
    habitat: ["forest"],
    notes: "One of my favorite birds. I love the crescendo song of the Ovenbird. And, I find its name funny. Very common in forests during migration season. I believe they breed in Prince William Forest.",
    photos: [{ file: "oven.JPG", caption: "Glencarlyn Park, 4/28/24"  },
            { file: "oven2.JPG", caption: "Prince William Forest Park, 5/1/21"  }],
    videoUrl: ""
  },
  {
    commonName: "Red-eyed Vireo",
    scientificName: "Vireo olivaceus",
    dateFirstSeen: "2021-05-01",
    location: "Prince William Forest Park, VA, USA",
    habitat: ["forest"],
    notes: "A very common songbird of forests of any size. Its question and answer song is heard throughout the day in the summer. Hangs out at the very tops of trees and makes its nest in a fork in an oak tree.",
    photos: [{ file: "redEyedVireo.JPG", caption: "Singing its long song" }],
    videoUrl: ""
  },
  {
    commonName: "Northern Parula",
    scientificName: "Setophaga americana",
    dateFirstSeen: "2021-05-01",
    location: "Prince William Forest Park, VA, USA",
    habitat: ["forest"],
    notes: "Very common during the first two weeks of May in Virginia. Its rising song ending with a sharp drop is heard in all kinds of forest habitat during this time. Tiny and fast, hard to photograph as it forages in the canopy",
    photos: [{ file: "parula.JPG", caption: "Female coming down for a quick bath in a stream" }],
    videoUrl: ""
  },
   {
    commonName: "Blackpoll Warbler",
    scientificName: "Setophaga striata",
    dateFirstSeen: "2021-05-29",
    location: "Prince William Forest Park, VA, USA",
    habitat: ["forest"],
    notes: "Very common during the second and third weeks of May, when its dotted song rings in any patch of forest in the area. Very hard to see, as it is tiny and hangs at the very tops of trees.",
    photos: [{ file: "blackpoll.JPG", caption: "Hard to see, but is foraging" }],
    videoUrl: ""
  },
   {
    commonName: "Wood Thrush",
    scientificName: "Hylocichla mustelina",
    dateFirstSeen: "2021-05-01",
    location: "Prince William Forest Park, VA, USA",
    habitat: ["forest"],
    notes: "An uncommon migrant and breeder in the area. Its ethereal flute-like song haunts deep forests with large trees. Usually sings at the very tops of trees, so is hard to see",
    photos: [{ file: "woodThrush.JPG", caption: "Bad quality. Came down low and was feeding a Cowbird chick" }],
    videoUrl: ""
  },
  {
    commonName: "Brown-headed Cowbird",
    scientificName: "Molothrus ater",
    dateFirstSeen: "2021-05-15",
    location: "Glencarlyn Park, VA, USA",
    habitat: ["open field"],
    notes: "A common resident bird of open fields and large lawns. Gathers in large flocks. A brood parasite, targets forest birds like the Wood Thrush in fragmented habitats. Because of this, the Cowbird is not one of my favorite birds",
    photos: [{ file: "cowbirdF.JPG", caption: "Checking herself out in our car's side mirrors" },
            { file: "cowbirdM.JPG", caption: "Pair of males in a tree" }],
    videoUrl: ""
  },
  {
    commonName: "Louisiana Waterthrush",
    scientificName: "Parkesia motacilla",
    dateFirstSeen: "2021-05-01",
    location: "Prince William Forest Park, VA, USA",
    habitat: ["forest"],
    notes: "Have only seen a few times. This is probably because they are early migrants and I don't go birdwatching that often in March and April. If you know where to look, they are common.",
    photos: [{ file: "lowa.JPG", caption: "Riverbend Park, 3/28/24" }],
    videoUrl: ""
  },
  {
    commonName: "American Redstart",
    scientificName: "Setophaga ruticilla",
    dateFirstSeen: "2021-08-14",
    location: "Shenandoah National Park, VA, USA",
    habitat: ["forest"],
    notes: "Common migrant in forests with lots of understory trees. Also common in forest edges. The song is distinctive, often with a sneeze at the end. Frequently fans its tail and shows off its red to onlookers",
    photos: [{ file: "redstartM.JPG", caption: "Singing in a low tree" },
            { file: "redstartF.JPG", caption: "Female foraging in a low tree while fanning its tail" }],
    videoUrl: ""
  },
  {
    commonName: "Northern Waterthrush",
    scientificName: "Parkesia noveboracensis",
    dateFirstSeen: "2021-08-28",
    location: "Dyke Marsh, VA, USA",
    habitat: ["marsh"],
    notes: "Uncommon. Interestingly I have seen them in marsh habitats when they supposedly breed in swamps and bogs. I saw one at Dyke and another at Jug Bay.",
    photos: [{ file: "nowa.JPG", caption: "Dyke Marsh, 8/28/21" }],
    videoUrl: ""
  },
  {
    commonName: "Black-and-white Warbler",
    scientificName: "Mniotilta varia",
    dateFirstSeen: "2021-05-08",
    location: "Huntley Meadows Hike & Bike, VA, USA",
    habitat: ["forest"],
    notes: "Very common during migration season in any type of forest. Not a deep forest bird, likes the edges and sunny areas of the forest. Seems to associate with habitat suited for Redstarts.",
    photos: [{ file: "blw.JPG", caption: "Meadowood Recreation Area, 9/21/24" }],
    videoUrl: ""
  },
   {
    commonName: "Acadian Flycatcher",
    scientificName: "Empidonax virescens",
    dateFirstSeen: "2021-05-02",
    location: "Huntley Meadows, VA, USA",
    habitat: ["forest"],
    notes: "A common denizen of forests. Likes to live near trees and stays just above eye level for feeding. Its ker-chip song punctuates the woods all summer long",
    photos: [{ file: "acadian.JPG", caption: "Making its kerchip calls in a small patch of swampy woods" }],
    videoUrl: ""
  },
  {
    commonName: "Savannah Sparrow",
    scientificName: "Passerculus sandwichensis",
    dateFirstSeen: "2021-04-24",
    location: "Huntley Meadows, VA, USA",
    habitat: ["open field", "marsh", "beach"],
    notes: "Uncommon migrant to the area. Frequents open fields and beaches.",
    photos: [{ file: "savannah.JPG", caption: "Foraging early in spring migration at Huntley Meadows in the marsh" }],
    videoUrl: ""
  },
  {
    commonName: "Blue-gray Gnatcatcher",
    scientificName: "Polioptila caerulea",
    dateFirstSeen: "2021-04-09",
    location: "Huntley Meadows, VA, USA",
    habitat: ["forest"],
    notes: "Very common during migration season and as a breeder in the area. Its harsh calls are heard throughout the day. They are very hard to find, as they quickly flit about at the tops of trees.",
    photos: [{ file: "gnat.JPG", caption: "Quickly took this photo before the gnatcatcher flew away. Handsome little birds" }],
    videoUrl: ""
  },
  {
    commonName: "Pine Warbler",
    scientificName: "Setophaga pinus",
    dateFirstSeen: "2021-04-04",
    location: "Huntley Meadows, VA, USA",
    habitat: ["forest"],
    notes: "An early migrant in the area. As its name suggests, it loves pines. In any pine grove during migration, you can find a Pine Warbler. It is rarer during the summer.",
    photos: [{ file: "pine.JPG", caption: "A small yellow bird found very early during migration season. Interestingly was not hanging out in pines" }],
    videoUrl: ""
  },
  {
    commonName: "Palm Warbler",
    scientificName: "Setophaga palmarum",
    dateFirstSeen: "2021-04-04",
    location: "Huntley Meadows, VA, USA",
    habitat: ["forest"],
    notes: "Another warbler that migrates early. Always wags its tail and likes to hang out on the ground, unlike other warblers.",
    photos: [{ file: "palm.JPG", caption: "Feeding on the ground during Fall migration. The plumage is a bit drabber. Note the yellow tail." }],
    videoUrl: ""
  },
  {
    commonName: "Prothonotary Warbler",
    scientificName: "Protonotaria citrea",
    dateFirstSeen: "2021-04-17",
    location: "Dyke Marsh, VA, USA",
    habitat: ["swamp"],
    notes: "A very common breeder in swamps and riverside woods in the area. I still can't forget my first time really getting to see this bird. It amazed me how bright this bird was; it was like a highlighter. I took the video below during that time, and I still remember this moment to this day. I think that the ringtone adds something interesting to the song.",
    photos: [{ file: "proth.JPG", caption: "Huntley Meadows, 5/2/21" },
            { file: "pro2.JPG", caption: "Jug Bay, 5/15/22" }],
    videoUrl: ""
  },
  {
    commonName: "Virginia Rail",
    scientificName: "Rallus limicola",
    dateFirstSeen: "2021-12-25",
    location: "Huntley Meadows, VA, USA",
    habitat: ["marsh"],
    notes: "Rare. The first time I saw was when I went to Huntley Meadows for a regular outing when I saw a crowd of birders on the boardwalk. I asked what they were seeing and they told me it was the rail. This was my second rail stakeout in Huntley Meadows. We waited and the rail stuck its head out of a clump of cattails before revealing itself completely and sitting still. I took as many photos as I could. I was especially intrigued at its eyes.",
    photos: [{ file: "vaRail.JPG", caption: "In Holly Tree, backyard" }],
    videoUrl: ""
  },
   {
    commonName: "Fox Sparrow",
    scientificName: "Passerella iliaca",
    dateFirstSeen: "2022-01-08",
    location: "Huntley Meadows, VA, USA",
    habitat: ["forest"],
    notes: "Uncommon winter migrant to the area. A very large sparrow, have only seen a couple times at Huntley Meadows. A pretty sparrow.",
    photos: [{ file: "foxSparrow.JPG", caption: "In a low tree during the winter" }],
    videoUrl: ""
  },
     {
    commonName: "Brant",
    scientificName: "Branta bernicla",
    dateFirstSeen: "2021-12-20",
    location: "Jamaica Bay NWR, NY, USA",
    habitat: ["coast"],
    notes: "It was winter when I went to New York City for vacation. I heard that Jamaica Bay NWR was a great birdwatching spot, so I headed there. It was a windy winter morning and there were geese everywhere. It was the first time I had seen so many before. The Brant were near the parking lot right on the beach.",
    photos: [{ file: "brant.JPG", caption: "In Holly Tree, backyard" }],
    videoUrl: ""
  },
  {
    commonName: "Great Black-backed Gull",
    scientificName: "Larus marinus",
    dateFirstSeen: "2021-12-21",
    location: "Central Park, NY, USA",
    habitat: ["coast"],
    notes: "It was winter when I went to New York City for vacation. Lots of Great Black-backed Gulls on the coast and interestingly there were a couple in Central Park as well.",
    photos: [{ file: "blackBack.JPG", caption: "On one of the ponds in Central Park associating with Herring Gulls" }],
    videoUrl: ""
  },
  {
    commonName: "Oriental Magpie",
    scientificName: "Pica serica",
    dateFirstSeen: "2021-06-28",
    location: "Neighborhood, Seoul, South Korea",
    habitat: ["urban"],
    notes: "A symbol of good luck in Korea. Koreans believe that when the Magpie calls, a person they know is coming to visit them. Very common in all habitats, from urban to farmland.",
    photos: [{ file: "magpie.JPG", caption: "Looking straight at me. An intelligent looking bird" },
            { file: "magpieChick.JPG", caption: "Juvenile learning the ropes. Its mom is out of frame" }],
    videoUrl: ""
  },
  {
    commonName: "Large-billed Crow",
    scientificName: "Corvus macrorhynchos",
    dateFirstSeen: "2021-06-28",
    location: "Neighborhood, Seoul, South Korea",
    habitat: ["urban"],
    notes: "Very common in Korea. Their calls can be heard in cities and in mountains. They call especially during dawn.",
    photos: [{ file: "largeBill.JPG", caption: "Sitting on top of a Buddhist temple, making its calls" }],
    videoUrl: ""
  },
  {
    commonName: "Brown-eared Bulbul",
    scientificName: "Hypsipetes amaurotis",
    dateFirstSeen: "2021-06-28",
    location: "Neighborhood, Seoul, South Korea",
    habitat: ["urban"],
    notes: "Very very very common in Korea. In all habitats with trees. Their calls are constant and vociferous. A garrulous bird.",
    photos: [{ file: "bulbul.JPG", caption: "Making its loud calls" },
            { file: "bulbul2.JPG", caption: "Plain yet still an attractive bird. Note its chestnut ears and eyes" }],
    videoUrl: ""
  },
  {
    commonName: "Azure-winged Magpie",
    scientificName: "Cyanopica cyanus",
    dateFirstSeen: "2021-07-02",
    location: "Waryong Park, Seoul, South Korea",
    habitat: ["urban", "forest"],
    notes: "Less common than the Oriental Magpie. Has a harsher call and lives in more forested areas. Their blue wings and black caps are distinctive.",
    photos: [{ file: "azure.JPG", caption: "They hang out at the tops of trees. Note the black cap and sky blue wings" }],
    videoUrl: ""
  },
   {
    commonName: "Eurasian Tree Sparrow",
    scientificName: "Passer montanus",
    dateFirstSeen: "2021-07-02",
    location: "Waryong Park, Seoul, South Korea",
    habitat: ["urban", "forest"],
    notes: "Very common in all habitats in Korea. Comparable to the House Sparrow in America.",
    photos: [{ file: "eurasianSparrow.JPG", caption: "A cute little bird. Both sexes have the same plumage" },
            { file: "eurasianSparrow2.JPG", caption: "Swaying in the trees by a marsh" }],
    videoUrl: ""
  },
  {
    commonName: "Oriental Turtle-Dove",
    scientificName: "Streptopelia orientalis",
    dateFirstSeen: "2021-07-02",
    location: "Waryong Park, Seoul, South Korea",
    habitat: ["urban", "forest"],
    notes: "Common in Korea. Their five part calls punctuate the droning of the cicadas in the late morning and early afternoon.",
    photos: [{ file: "turtleDove.JPG", caption: "Sitting on top of a palace roof" }],
    videoUrl: ""
  },
    {
    commonName: "Gray Heron",
    scientificName: "Ardea cinerea",
    dateFirstSeen: "2021-07-12",
    location: "Cheonggyecheon, Seoul, South Korea",
    habitat: ["open water", "marsh", "mudflat"],
    notes: "Common in bodies of water in Korea. Many can be found in Cheonggyecheon. I also found a couple on the mudflats of the Yellow Sea.",
    photos: [{ file: "grayHeron.JPG", caption: "Resting in a tree by the side of a stream. Right before, it was making some crazy shapes with its neck" }],
    videoUrl: ""
  },
    {
    commonName: "Daurian Redstart",
    scientificName: "Phoenicurus auroreus",
    dateFirstSeen: "2021-07-13",
    location: "Bomun Lake, Gyeongsangbuk-do, South Korea",
    habitat: ["forest"],
    notes: "Very common. I have seen many in city parks in Korea. They often trick me into thinking they are other flycatchers.",
    photos: [{ file: "daurian.JPG", caption: "Female or juvenile sitting in a small tree in the mountains" }],
    videoUrl: ""
  },
   {
    commonName: "Japanese Pygmy Woodpecker",
    scientificName: "Yungipicus kizuki",
    dateFirstSeen: "2021-07-13",
    location: "Bomun Lake, Gyeongsangbuk-do, South Korea",
    habitat: ["forest"],
    notes: "Supposedly a common Woodpecker in Korea. Comparable to the Downy Woodpecker in Virginia. However, I have only seen once. Was associating with Asian Tits by a lake.",
    photos: [{ file: "pygmy.JPG", caption: "Pecking away at a Cherry tree" }],
    videoUrl: ""
  },
   {
    commonName: "Great Cormorant",
    scientificName: "Phalacrocorax carbo",
    dateFirstSeen: "2021-07-13",
    location: "Bomun Lake, Gyeongsangbuk-do, South Korea",
    habitat: ["open water"],
    notes: "A common Cormorant in Korea. Found in both freshwater and saltwater habitats.",
    photos: [{ file: "greatCormorant.JPG", caption: "Resting on posts in the water" }],
    videoUrl: ""
  },
   {
    commonName: "Little Egret",
    scientificName: "Egretta garzetta",
    dateFirstSeen: "2021-07-13",
    location: "Bomun Lake, Gyeongsangbuk-do, South Korea",
    habitat: ["open water", "marsh"],
    notes: "A common small egret of Korea. Found mainly in freshwater habitats. Many live along Cheonggyecheon in Seoul. Similar to the Snowy Egret of America.",
    photos: [{ file: "littleEgret.JPG", caption: "Fishing in the lake. Still in its breeding plumage, as indicated by its ponytail" }],
    videoUrl: ""
  },
   {
    commonName: "Eastern Spot-billed Duck",
    scientificName: "Anas zonorhyncha",
    dateFirstSeen: "2021-07-13",
    location: "Bomun Lake, Gyeongsangbuk-do, South Korea",
    habitat: ["marsh", "open water"],
    notes: "Very common during the summer, replacing the Mallard. Lives in all types of freshwater habitats.",
    photos: [{ file: "spotBelly.JPG", caption: "Floating on the water" }],
    videoUrl: ""
  },
   {
    commonName: "Asian Tit",
    scientificName: "Parus cinereus",
    dateFirstSeen: "2021-07-14",
    location: "Bomun Lake, Gyeongsangbuk-do, South Korea",
    habitat: ["forest"],
    notes: "Very common. I have seen many in city parks and forests in Korea. Acts like a Chickadee, creating mixed species flocks around it.",
    photos: [{ file: "asianTit.JPG", caption: "Not the best photo, but sitting in a Cherry tree. Note the black strip running down the center of its belly" }],
    videoUrl: ""
  },
   {
    commonName: "Common Cuckoo",
    scientificName: "Cuculus canorus",
    dateFirstSeen: "2021-07-14",
    location: "Bomun Lake, Gyeongsangbuk-do, South Korea",
    habitat: ["forest"],
    notes: "Common in forests in Korea, singing their classic cuckoo song. Usually sings very early in the morning.",
    photos: [{ file: "cuckoo.JPG", caption: "Singing its song early in the morning" }],
    videoUrl: ""
  },
  {
    commonName: "Black-naped Oriole",
    scientificName: "Oriolus chinensis",
    dateFirstSeen: "2021-07-14",
    location: "Bomun Lake, Gyeongsangbuk-do, South Korea",
    habitat: ["forest"],
    notes: "Common in mountain forests in Korea. Sings an ethereal flute like song and makes cat-like calls. A bright yellow bird with a black eye mask, yet a hard bird to spot.",
    photos: [],
    videoUrl: ""
  },
  {
    commonName: "Black-tailed Gull",
    scientificName: "Larus crassirostris",
    dateFirstSeen: "2021-07-14",
    location: "Pohang Coast, Gyeongsangbuk-do, South Korea",
    habitat: ["forest"],
    notes: "Very common on the shores of Korea during the summer, both on rocky shores and mudflats.",
    photos: [{ file: "blackTailGull.JPG", caption: "On the mudflats feeding on crabs" }],
    videoUrl: ""
  },
  {
    commonName: "Little Heron",
    scientificName: "Butorides atricapilla",
    dateFirstSeen: "2021-07-16",
    location: "Seoul Forest, Seoul, South Korea",
    habitat: ["marsh"],
    notes: "Common in marshes and rice fields in Korea. Comparable to a Green Heron or Night Heron.",
    photos: [{ file: "littleHeron.JPG", caption: "Fishing in the rice fields" }],
    videoUrl: ""
  },
  {
    commonName: "Great Spotted Woodpecker",
    scientificName: "Dendrocopos major",
    dateFirstSeen: "2021-07-17",
    location: "Bukhansan National Park, Seoul, South Korea",
    habitat: ["forest"],
    notes: "Uncommon in deep mountain forests in Korea. Have seen one at Bukhansan National Park in the middle of the trail.",
    photos: [{ file: "greatSpot.JPG", caption: "Bad quality, but can see the woodpecker near the center pecking on an Oak tree" }],
    videoUrl: ""
  },
  {
    commonName: "Ring-necked Pheasant",
    scientificName: "Phasianus colchicus",
    dateFirstSeen: "2021-07-22",
    location: "Namsan Outdoor Botanical Garden, Seoul, South Korea",
    habitat: ["forest", "meadow"],
    notes: "Uncommmon in forests and open areas in Korea. Seeing the male in person was incredible. Surprisingly I saw it in a park in the middle of the city.",
    photos: [{ file: "ringMale.JPG", caption: "An elegant male with its very long tail" },
            { file: "ringFemale.JPG", caption: "An understated female sitting in a nearby bush" }],
    videoUrl: ""
  },
  {
    commonName: "Vinous-throated Parrotbill",
    scientificName: "Suthora webbiana",
    dateFirstSeen: "2021-07-22",
    location: "Namsan Outdoor Botanical Garden, Seoul, South Korea",
    habitat: ["scrub"],
    notes: "Very common. Exists in city parks in the bushes and in farmland along the edges of the fields. Very loud and active.",
    photos: [{ file: "parrotbill.JPG", caption: "Feeding in bushes on the edge of the rice fields" }],
    videoUrl: ""
  },
  {
    commonName: "Chinese Blackbird",
    scientificName: "Turdus mandarinus",
    dateFirstSeen: "2021-07-30",
    location: "Olympic Park, Seoul, South Korea",
    habitat: ["open field"],
    notes: "Common in lawns across Korea. Found a couple while birding in the Olympic Park, which has many open lawns.",
    photos: [{ file: "chineseBlack.JPG", caption: "A juvenile feeding on the ground" }],
    videoUrl: ""
  },
  {
    commonName: "Eurasian Jay",
    scientificName: "Garrulus glandarius",
    dateFirstSeen: "2022-06-28",
    location: "Seoripul Park, Seoul, South Korea",
    habitat: ["forest"],
    notes: "An uncommon resident bird of Korea. Lives in forests and is very loud, constantly calling with its scratchy calls. When I saw it, it was associating with Asian Tits",
    photos: [{ file: "eurasianJay.JPG", caption: "Sitting in a tree on a rainy day. The eye kind of creeps me out" }],
    videoUrl: ""
  },
  {
    commonName: "Gray-backed Thrush",
    scientificName: "Turdus hortulorum",
    dateFirstSeen: "2022-06-28",
    location: "Seoripul Park, Seoul, South Korea",
    habitat: ["forest"],
    notes: "A common migrant to Korea. Saw associating with Asian Tits on a rainy day. Apparently the most common breeding thrush in Korea.",
    photos: [],
    videoUrl: ""
  },
  {
    commonName: "Marsh Tit",
    scientificName: "Poecile palustris",
    dateFirstSeen: "2021-07-02",
    location: "Waryong Park, Seoul, South Korea",
    habitat: ["forest"],
    notes: "Looks almost identical to the Chickadees of America. Associates with Asian Tits and makes their Chickadee-like calls.",
    photos: [{ file: "marshTit.JPG", caption: "Was preening itself in a Ginkgo Tree" }],
    videoUrl: ""
  },
  {
    commonName: "Oriental Reed Warbler",
    scientificName: "Acrocephalus orientalis",
    dateFirstSeen: "2022-07-02",
    location: "Gyeongpo Lake, Gangwon-do, South Korea",
    habitat: ["forest"],
    notes: "A common migrant in marshes of Korea. A large, brown warbler with an interesting song. Sounds sort of like a rusty hinge.",
    photos: [{ file: "reedWarbler.JPG", caption: "Singing on Lotus plants" }],
    videoUrl: ""
  },
  {
    commonName: "Common Kingfisher",
    scientificName: "Alcedo atthis",
    dateFirstSeen: "2022-07-02",
    location: "Gyeongpo Lake, Gangwon-do, South Korea",
    habitat: ["forest"],
    notes: "Uncommon breeder in Korea. Hangs near streams and other bodies of water.",
    photos: [],
    videoUrl: ""
  },
  {
    commonName: "Whiskered Tern",
    scientificName: "Chlidonias hybrida",
    dateFirstSeen: "2022-07-02",
    location: "Gyeongpo Lake, Gangwon-do, South Korea",
    habitat: ["forest"],
    notes: "A tern of Korea. Similar to the Common Tern, but has a black belly and dark red bill.",
    photos: [{ file: "whiskered.JPG", caption: "Resting on a post with Great Cormorants" }],
    videoUrl: ""
  },
  {
    commonName: "Hooded Warbler",
    scientificName: "Setophaga citrina",
    dateFirstSeen: "2022-06-04",
    location: "Shenandoah National Park, VA, USA",
    habitat: ["forest"],
    notes: "An uncommon migrant to the area. In migration and during the breeding season, hangs out in areas with good secondary cover. A distinctive song with the wheeo at the end.",
    photos: [],
    videoUrl: ""
  },
  {
    commonName: "Kentucky Warbler",
    scientificName: "Geothlypis formosa",
    dateFirstSeen: "2022-06-04",
    location: "Shenandoah National Park, VA, USA",
    habitat: ["forest"],
    notes: "A rare migrant to the area. Mainly breeds in the Blue Ridge Mountains, in places like Shenandoah and GR Thompson WMA. Have only heard one singing at Shenandoah. Hangs out in the ground under thick underbrush.",
    photos: [],
    videoUrl: ""
  },
   {
    commonName: "Cerulean Warbler",
    scientificName: "Setophaga cerulea",
    dateFirstSeen: "2022-06-04",
    location: "Shenandoah National Park, VA, USA",
    habitat: ["forest"],
    notes: "A rare migrant to the area. Mainly breeds in the Blue Ridge Mountains, in places like Shenandoah and GR Thompson WMA. Have only heard one singing at Shenandoah. Hangs out in the ground under thick underbrush.",
    photos: [],
    videoUrl: ""
  },
  {
    commonName: "Common Raven",
    scientificName: "Corvus corax",
    dateFirstSeen: "2022-06-04",
    location: "Shenandoah National Park, VA, USA",
    habitat: ["forest", "open field"],
    notes: "Uncommon in the suburbs, more common in the mountains. Flies solo or as a pair, making its deep croaking call in the mountains.",
    photos: [],
    videoUrl: ""
  },
  {
    commonName: "Yellow-billed Cuckoo",
    scientificName: "Coccyzus americanus",
    dateFirstSeen: "2022-05-28",
    location: "Occoquan Bay NWR, VA, USA",
    habitat: ["forest"],
    notes: "An uncommon migrant and breeder in Virginia. Frequents open or young woodlands near water. Makes its clicking song throughout the day. Feeds on tent caterpillars and apparently vomits its stomach lining every few days.",
    photos: [],
    videoUrl: ""
  },
   {
    commonName: "Yellow-breasted Chat",
    scientificName: "Icteria virens",
    dateFirstSeen: "2022-05-28",
    location: "Occoquan Bay NWR, VA, USA",
    habitat: ["scrub"],
    notes: "Common in the right places as a breeder. Breeds almost exclusively in Occoquan NWR in the area, makings its strange cat like noises and mocking other birds' songs. Notoriously hard to find and take a photo.",
    photos: [],
    videoUrl: ""
  },
  {
    commonName: "Summer Tanager",
    scientificName: "Piranga rubra",
    dateFirstSeen: "2022-05-21",
    location: "Huntley Meadows, VA, USA",
    habitat: ["forest", "scrub", "meadow"],
    notes: "An uncommon migrant to Virginia. Breeds at Huntley Meadows and Meadowood Recreation Area. The only all red bird in North America. Has a song with three different parts, compared to the Scarlet Tanager's song with one burry part.",
    photos: [{ file: "summerTanager.JPG", caption: "Calling its chebec call in a Cherry tree" }],
    videoUrl: ""
  },
  {
    commonName: "Chestnut-sided Warbler",
    scientificName: "Setophaga pensylvanica",
    dateFirstSeen: "2022-05-02",
    location: "Backyard, VA, USA",
    habitat: ["open woods"],
    notes: "Common migrant to the area. More common in the spring than in the fall, its pleased pleased pleased to meetcha song rings in open forests and small woodlots throughout May.",
    photos: [{ file: "chestnutSided.JPG", caption: "Foraging quickly in a tree" }],
    videoUrl: ""
  },
  {
    commonName: "Yellow-throated Vireo",
    scientificName: "Vireo flavifrons",
    dateFirstSeen: "2022-05-15",
    location: "Jug Bay Wetlands Sanctuary, MD, USA",
    habitat: ["forest"],
    notes: "Uncommon. Frequently hangs out at the tops of oak trees, especially White Oaks. A real treat to see if you can find it in the canopy",
    photos: [{ file: "yellowVireo.JPG", caption: "Male singing its burry song high in a White Oak tree" }],
    videoUrl: ""
  },
  {
    commonName: "Blue Grosbeak",
    scientificName: "Passerina caerulea",
    dateFirstSeen: "2023-05-13",
    location: "Jug Bay Wetlands Sanctuary, MD, USA",
    habitat: ["meadow"],
    notes: "A beautiful grosbeak. Like a Cardinal, but blue. Sings its sweet, rolling song in the Spring and Summer in meadows outlined by trees",
    photos: [{ file: "blueGros.JPG", caption: "Male singing in a tree by a small field. Note its chestnut wing patches" }],
    videoUrl: ""
  },
  {
    commonName: "Orchard Oriole",
    scientificName: "Icterus spurius",
    dateFirstSeen: "2021-05-22",
    location: "Dyke Marsh, VA, USA",
    habitat: ["swamp"],
    notes: "A common migrant in Virginia. Has a more rolling song compared to the Baltimore. Interestingly, first year males are bright yellow with a black face mask.",
    photos: [{ file: "orchard.JPG", caption: "A male in a willow tree singing" },
            { file: "orchardJit.JPG", caption: "A first year male showing its distinctive plumage" }],
    videoUrl: ""
  },
  {
    commonName: "Purple Martin",
    scientificName: "Progne subis",
    dateFirstSeen: "2022-05-14",
    location: "Patuxent Research Wildlife Refuge, MD, USA",
    habitat: ["open field"],
    notes: "An uncommon migrant to the area. North America's largest swallow, it is always found near martin houses. Large and has a distinctive short, burry call",
    photos: [{ file: "purpleMartin.JPG", caption: "Calling outside of its house for the summer" }],
    videoUrl: ""
  },
  {
    commonName: "Eastern Warbling Vireo",
    scientificName: "Vireo gilvus",
    dateFirstSeen: "2020-05-30",
    location: "Dyke Marsh, VA, USA",
    habitat: ["open woods", "river"],
    notes: "An uncommon migrant to the area. Frequently found in open riparian woodlands, in places like Dyke Marsh. An uncommon breeder in the area, more common the farther north you go. Its rollicking song is distinctive.",
    photos: [],
    videoUrl: ""
  },
  {
    commonName: "Spotted Sandpiper",
    scientificName: "Actitis macularius",
    dateFirstSeen: "2022-05-08",
    location: "Dyke Marsh, VA, USA",
    habitat: ["river"],
    notes: "An uncommon migrant to the area. North America's largest swallow, it is always found near martin houses. Large and has a distinctive short, burry call",
    photos: [{ file: "spottedSandpiper.JPG", caption: "Feeding on the rocks by the river's shore" }],
    videoUrl: ""
  },
  {
    commonName: "Northern Rough-winged Swallow",
    scientificName: "Stelgidopteryx serripennis",
    dateFirstSeen: "2022-05-08",
    location: "Dyke Marsh, VA, USA",
    habitat: ["river", "marsh"],
    notes: "An uncommon migrant to the area. Does not hang out in large flocks. Found in places like Dyke Marsh and other locations along the river. Quite a plain looking swallow.",
    photos: [{ file: "roughWing.JPG", caption: "Resting on a branch by the river" }],
    videoUrl: ""
  },
  {
    commonName: "Nanday Parakeet",
    scientificName: "Aratinga nenday",
    dateFirstSeen: "2022-04-11",
    location: "Fort De Soto Park, FL, USA",
    habitat: ["urban", "scrub"],
    notes: "One of the first birds I saw when I arrived at Fort De Soto Park. Making loud calls and were traveling in a flock. While invasive, being able to look at parrots in the wild was quite nice.",
    photos: [{ file: "nanday.JPG", caption: "Teal chest patch is noticable" }],
    videoUrl: ""
  },
  {
    commonName: "Sanderling",
    scientificName: "Calidris alba",
    dateFirstSeen: "2022-04-11",
    location: "Fort De Soto Park, FL, USA",
    habitat: ["beach"],
    notes: "Much smaller than I imagined. Looking at them running along the shore and away from the waves was quite cute.",
    photos: [{ file: "sanderlingFlock.JPG", caption: "Flock of Sanderlings on shore" },
            { file: "shoreCrazy.JPG", caption: "Three species in this photo: Sanderling, Dunlin, & Least Sandpiper. Note froth on Sandpiper's beak in center" }],
    videoUrl: ""
  },
  {
    commonName: "Dunlin",
    scientificName: "Calidris alpina",
    dateFirstSeen: "2022-04-11",
    location: "Fort De Soto Park, FL, USA",
    habitat: ["beach"],
    notes: "A larger shorebird. The black belly patch is distinctive.",
    photos: [{ file: "dunlin.JPG", caption: "Probing sand for food" }],
    videoUrl: ""
  },
  {
    commonName: "Least Sandpiper",
    scientificName: "Calidris minutilla",
    dateFirstSeen: "2022-04-11",
    location: "Fort De Soto Park, FL, USA",
    habitat: ["beach", "mudflat"],
    notes: "Common both on the beach and in freshwater marshes like Huntley Meadows. Large congregations in Huntley during the fall. Small size and yellow legs are distinctive.",
    photos: [{ file: "least.JPG", caption: "Huntley in Fall" },
            { file: "leastPair.JPG", caption: "Pair on the beach. Dunlin in the background" }],
    videoUrl: ""
  },
  {
    commonName: "Ruddy Turnstone",
    scientificName: "Arenaria interpres",
    dateFirstSeen: "2022-04-11",
    location: "Fort De Soto Park, FL, USA",
    habitat: ["beach", "coast"],
    notes: "Common on the shore. Love how colorful the bird is.",
    photos: [{ file: "ruddy.JPG", caption: "On rocky shore; especially like the color of the water" }],
    videoUrl: ""
  },
  {
    commonName: "Brown Pelican",
    scientificName: "Pelecanus occidentalis",
    dateFirstSeen: "2022-04-11",
    location: "Fort De Soto Park, FL, USA",
    habitat: ["ocean"],
    notes: "Quite common when I went to Tampa. Many were sitting on the water in the bay.",
    photos: [{ file: "pelican.JPG", caption: "Floating on the water" }],
    videoUrl: ""
  },
  {
    commonName: "Prairie Willet",
    scientificName: "Tringa inornata",
    dateFirstSeen: "2022-04-11",
    location: "Fort De Soto Park, FL, USA",
    habitat: ["beach"],
    notes: "Smaller than I had imagined. Seeing the wing pattern in person was incredible. Quite common on the beach, strutting around and probing for food.",
    photos: [{ file: "willet.JPG", caption: "While plain, still quite handsome" },
            { file: "willetWing.JPG", caption: "Blurry, but note the flashy wing pattern" }],
    videoUrl: ""
  },
  {
    commonName: "Laughing Gull",
    scientificName: "Leucophaeus atricilla",
    dateFirstSeen: "2020-08-22",
    location: "Anacostia Park, DC, USA",
    habitat: ["beach", "river"],
    notes: "Common on Southeastern beaches. The call actually does sound like somebody laughing.",
    photos: [{ file: "laughing.JPG", caption: "In the very center of the large flock, with the black head" }],
    videoUrl: ""
  },
  {
    commonName: "Black Skimmer",
    scientificName: "Rynchops niger",
    dateFirstSeen: "2022-04-11",
    location: "Fort De Soto Park, FL, USA",
    habitat: ["beach"],
    notes: "Seeing the bills in person was quite the sight. They are bright orange and very long, with the lower bill being longer than the upper one. Many were doing courtship displays when I was in Florida.",
    photos: [{ file: "skimmer.JPG", caption: "The bill still amazes me" },
            { file: "skimmerPair.JPG", caption: "Perhaps a courtship ritual" },
            { file: "skimmerFlock.JPG", caption: "Hundreds were just loafing on the beach" }],
    videoUrl: ""
  },
  {
    commonName: "Royal Tern",
    scientificName: "Thalasseus maximus",
    dateFirstSeen: "2022-04-11",
    location: "Fort De Soto Park, FL, USA",
    habitat: ["beach"],
    notes: "Common on the beaches of the Southeast. Very large and conspicuous because of their bright orange bills. Many were doing their courtship displays.",
    photos: [{ file: "royal.JPG", caption: "Quite a royal looking bird" },
            { file: "royalFlock.JPG", caption: "Couple dozen were loafing on the beach with Sandwiches, a couple Forster's, and some sandpipers and plovers" },
            { file: "royalPair.JPG", caption: "Courtship ritual. Note the funny looking fish" }],
    videoUrl: ""
  },
  {
    commonName: "Sandwich Tern",
    scientificName: "Thalasseus sandvicensis",
    dateFirstSeen: "2022-04-11",
    location: "Fort De Soto Park, FL, USA",
    habitat: ["beach"],
    notes: "Common on the beaches of the Southeast. Always hanging out with the Royal Terns. Kaufman's description of the birds were correct: 'The kid brother of the royal tern'",
    photos: [{ file: "sandwich.JPG", caption: "The bicolored bill is very distinctive" },
            { file: "sandwichFlock.JPG", caption: "Always tagging along with the larger Royals" },
            { file: "sandwichJuv.JPG", caption: "To the right is the Sandwich juvenile. The left is a Royal juvenile" }],
    videoUrl: ""
  },
  {
    commonName: "Red Knot",
    scientificName: "Calidris canutus",
    dateFirstSeen: "2022-04-11",
    location: "Fort De Soto Park, FL, USA",
    habitat: ["beach"],
    notes: "Uncommon. There was a flock of about 100 in the protected beach area with the skimmers and terns. Not in full breeding plumage yet when I saw them. After reading the book Moonbird, I was surprised at how long their migratory journey was and how endangered these birds really were.",
    photos: [{ file: "redknot.JPG", caption: "Large flock resting. Not in breeding plumage yet. This was taken in early April" }],
    videoUrl: ""
  },
  {
    commonName: "Black-bellied Plover",
    scientificName: "Pluvialis squatarola",
    dateFirstSeen: "2022-04-11",
    location: "Fort De Soto Park, FL, USA",
    habitat: ["beach", "mudflat"],
    notes: "Common when I went to Florida. Many were on the beaches, associating with the terns. There were also many on the mudflats on the bay. One of my favorite birds.",
    photos: [{ file: "bPlover.JPG", caption: "Nonbreeding plumage. Associating with the terns" },
            { file: "bPloverNice.JPG", caption: "Breeding plumage coming in. Hanging out on the flats" }],
    videoUrl: ""
  },
  {
    commonName: "Semipalmated Plover",
    scientificName: "Charadrius semipalmatus",
    dateFirstSeen: "2022-04-11",
    location: "Fort De Soto Park, FL, USA",
    habitat: ["beach", "mudflat"],
    notes: "Common. Abundant on the beaches when I went to Florida. Also present at Huntley in the Fall on the flats.",
    photos: [{ file: "semiP.JPG", caption: "Tiny little plover feeding on the beach by seaweed." }],
    videoUrl: ""
  },
  {
    commonName: "Reddish Egret",
    scientificName: "Egretta rufescens",
    dateFirstSeen: "2022-04-11",
    location: "Fort De Soto Park, FL, USA",
    habitat: ["beach", "ocean"],
    notes: "Uncommon but conspicuous in Florida. All across the coasts running in the water and harpooning fish.",
    photos: [{ file: "reddish.JPG", caption: "Running in the water, its characteristic fishing technique" }],
    videoUrl: ""
  },
  {
    commonName: "Short-billed Dowitcher",
    scientificName: "Limnodromus griseus",
    dateFirstSeen: "2022-04-11",
    location: "Fort De Soto Park, FL, USA",
    habitat: ["beach", "mudflat"],
    notes: "Common on the beaches. Larger than the other shorebirds and used its long bill to probe into the sand for food.",
    photos: [{ file: "shortDow.JPG", caption: "Bird with long bill probing in the foreground" }],
    videoUrl: ""
  },
  {
    commonName: "Marbled Godwit",
    scientificName: "Limosa fedoa",
    dateFirstSeen: "2022-04-12",
    location: "Grand Hyatt Tampa Bay, FL, USA",
    habitat: ["mudflat"],
    notes: "Uncommon. Saw 2 on the flats in the bay. Quite surprised when I saw them. The upturned bill is very unique.",
    photos: [{ file: "godwit.JPG", caption: "Not the best quality, but note the upturned bill" },
            { file: "godwitPair.JPG", caption: "A pair of them" }],
    videoUrl: ""
  },
  {
    commonName: "American Oystercatcher",
    scientificName: "Haematopus palliatus",
    dateFirstSeen: "2022-04-12",
    location: "Honeymoon Island State Park, FL, USA",
    habitat: ["oysterbeds"],
    notes: "Uncommon. Saw 1 at Honeymoon Island, where they had oyster beds. Its red bill is very noticable, even from a distance.",
    photos: [{ file: "oyster.JPG", caption: "Far out on the oyster beds. The bill is especially noticable" }],
    videoUrl: ""
  },
  {
    commonName: "Prairie Warbler",
    scientificName: "Setophaga discolor",
    dateFirstSeen: "2022-04-12",
    location: "Honeymoon Island State Park, FL, USA",
    habitat: ["scrub"],
    notes: "Common in their preferred habitat. Abundant in places like Occoquan. Their rising song is quite distinctive.",
    photos: [{ file: "prairie.JPG", caption: "Bright yellow bird in the mangroves. Winters in Florida" }],
    videoUrl: ""
  },
  {
    commonName: "Killdeer",
    scientificName: "Charadrius vociferus",
    dateFirstSeen: "2022-04-12",
    location: "Honeymoon Island State Park, FL, USA",
    habitat: ["open field", "coast"],
    notes: "Uncommon. I haven't seen that many in my years of birding. Some come through during Fall migration in Huntley.",
    photos: [{ file: "killdeer.JPG", caption: "On the flats in Huntley during Fall migration" },
            { file: "killdeerCall.JPG", caption: "Making its characteristic kill-deer call" }],
    videoUrl: ""
  },
  {
    commonName: "Common Ground Dove",
    scientificName: "Columbina passerina",
    dateFirstSeen: "2022-04-12",
    location: "Honeymoon Island State Park, FL, USA",
    habitat: ["scrub"],
    notes: "Saw one on Florida in the parking lot of a park by the ocean. Small and pink.",
    photos: [{ file: "groundDove.JPG", caption: "Small dove on the ground near a parking lot" }],
    videoUrl: ""
  },
  {
    commonName: "Forster's Tern",
    scientificName: "Sterna forsteri",
    dateFirstSeen: "2022-04-12",
    location: "Honeymoon Island State Park, FL, USA",
    habitat: ["beach", "coast"],
    notes: "Common when I was in Florida. The forked tails and black and red bills are distinctive. They hunt by hovering in the air and dive bombing into the water.",
    photos: [{ file: "forsterLoaf.JPG", caption: "Loafing in the sand" },
             { file: "forster.JPG", caption: "Two winter birds changing into breeding plumage" },
            { file: "forsterDive.JPG", caption: "Divebombing into the water to catch fish" }],
    videoUrl: ""
  },
  {
    commonName: "Common Nighthawk",
    scientificName: "Chordeiles minor",
    dateFirstSeen: "2022-04-11",
    location: "Grand Hyatt Tampa Bay, FL, USA",
    habitat: ["urban", "scrub"],
    notes: "Uncommon. When I used to live in an apartment, I think I would hear the nighthawk's calls on certain nights. I also see them active during dusk, especially around stadium lights.",
    photos: [],
    videoUrl: ""
  },
  {
    commonName: "Black-crowned Night Heron",
    scientificName: "Nycticorax nycticorax",
    dateFirstSeen: "2022-04-10",
    location: "Lettuce Lake Park, FL, USA",
    habitat: ["marsh", "river"],
    notes: "Uncommon. A small heron that haunts the river's edge. I believe the reason I haven't seen many are because these birds are actually nocturnal, being active around dusk and into the night.",
    photos: [{ file: "blackNight.JPG", caption: "Flying in a cypress swamp during the day. Usually active during the night" }],
    videoUrl: ""
  },
  {
    commonName: "Yellow-crowned Night Heron",
    scientificName: "Nyctanassa violacea",
    dateFirstSeen: "2022-04-10",
    location: "Grand Hyatt Tampa Bay, FL, USA",
    habitat: ["marsh"],
    notes: "Uncommon. Saw a couple in mangroves by the bay at dusk. Juveniles have a black bill, while Black-crowns have a yellowish bill",
    photos: [{ file: "yellowNight.JPG", caption: "Juvenile in the mangroves at evening. Note the black bill" }],
    videoUrl: ""
  },
  {
    commonName: "Tricolored Heron",
    scientificName: "Egretta tricolor",
    dateFirstSeen: "2022-04-10",
    location: "Grand Hyatt Tampa Bay, FL, USA",
    habitat: ["marsh"],
    notes: "Common. Saw a few roosting in mangroves by the bay at dusk. Both the juveniles and adults are striking. A smaller heron, about the size of a Reddish Egret",
    photos: [{ file: "tricolor.JPG", caption: "Adult in the mangroves. Sky blue bill and red eyes are unmistakable" },
            { file: "tricolorJuv.JPG", caption: "Juvenile was right by the adult. The yellow is distinctive" }],
    videoUrl: ""
  },
  {
    commonName: "Snowy Egret",
    scientificName: "Egretta thula",
    dateFirstSeen: "2022-04-10",
    location: "Grand Hyatt Tampa Bay, FL, USA",
    habitat: ["beach"],
    notes: "Common along the coast up and down the Eastern Seaboard. The first time I saw them was in Florida, hunting right by a boat launch. The yellow feet and black bill are distinctive.",
    photos: [{ file: "SnowyEgret.JPG", caption: "I find it funny how it is sitting on a No Trespassing sign. Shows how nature doesn't listen to human laws" },
            { file: "snowy.JPG", caption: "Hunting by a boat launch" }],
    videoUrl: ""
  },
  {
    commonName: "White Ibis",
    scientificName: "Eudocimus albus",
    dateFirstSeen: "2022-04-10",
    location: "Grand Hyatt Tampa Bay, FL, USA",
    habitat: ["mudflat", "marsh"],
    notes: "Common in Florida. Some have even come to Huntley Meadows as vagrants. I got to view one up close at Fort De Soto. It was resting in a tree and its blue eyes were incredible.",
    photos: [{ file: "ibis.JPG", caption: "Resting in some coastal trees. The curved red bill and skin patch makes it look almost like a dinosaur" }],
    videoUrl: ""
  },
  {
    commonName: "Boat-tailed Grackle",
    scientificName: "Quiscalus major",
    dateFirstSeen: "2022-04-10",
    location: "Grand Hyatt Tampa Bay, FL, USA",
    habitat: ["coast"],
    notes: "Common in the Southeast by the coast. Large and iridescent.",
    photos: [{ file: "boatTail.JPG", caption: "Note the large tail and iridescent feathers. Taken right outside of the hotel" }],
    videoUrl: ""
  },
  {
    commonName: "Roseate Spoonbill",
    scientificName: "Platalea ajaja",
    dateFirstSeen: "2022-04-10",
    location: "Grand Hyatt Tampa Bay, FL, USA",
    habitat: ["coast", "marsh"],
    notes: "Uncommon in the Southeast. Saw one fly by while observing the coast. A very exotic looking bird.",
    photos: [{ file: "roseate.JPG", caption: "Flying by while observing the coast. Note its bill that is wider at the tip" }],
    videoUrl: ""
  },
  {
    commonName: "Least Tern",
    scientificName: "Sternula antillarum",
    dateFirstSeen: "2022-04-10",
    location: "Grand Hyatt Tampa Bay, FL, USA",
    habitat: ["beach"],
    notes: "While endangered, they are quite common in certain places. Saw a couple in Florida and saw breeding pairs in Maine along with chicks.",
    photos: [{ file: "leastT.JPG", caption: "In a fenced off area on the beach for breeding" },
            { file: "leastTChick.JPG", caption: "A small chick. Colored like the sand for camoflauge. Very cute" },
            { file: "leastTPair.JPG", caption: "The parent and the chick" }],
    videoUrl: ""
  },
  {
    commonName: "Western Cattle-Egret",
    scientificName: "Ardea ibis",
    dateFirstSeen: "2022-04-14",
    location: "Tampa International Airport, FL, USA",
    habitat: ["farmland"],
    notes: "Quite common. I was very surprised to see this bird when the airplane was preparing to take off. I was glad to add another bird to the lifelist, even though I saw it during my final seconds in Florida.",
    photos: [{ file: "westCattle.JPG", caption: "Photo taken right out of the airplane. Feeding in the grassy patches between the runways. Florida really is wild" }],
    videoUrl: ""
  },
    {
    commonName: "Red-winged Blackbird",
    scientificName: "Agelaius phoeniceus",
    dateFirstSeen: "2020-05-25",
    location: "Huntley Meadows, VA, USA",
    habitat: ["marsh"],
    notes: "Very common in marshes across the area. The first time I saw them, I was amazed at the red and yellow wing patches of the males and their conk-a-ree songs.",
    photos: [{ file: "redBlackM.JPG", caption: "Singing on a cattail" },
            { file: "redBlackF.JPG", caption: "A well camoflauged female" }],
    videoUrl: ""
  },
  {
    commonName: "Mallard",
    scientificName: "Agelaius phoeniceus",
    dateFirstSeen: "2020-05-25",
    location: "Huntley Meadows, VA, USA",
    habitat: ["marsh"],
    notes: "Very common in marshes and rivers and any body of water. The classic duck",
    photos: [{ file: "mallard.JPG", caption: "Flock of them at Huntley Meadows" }],
    videoUrl: ""
  },
  {
    commonName: "Red-breasted Merganser",
    scientificName: "Mergus serrator",
    dateFirstSeen: "2023-04-03",
    location: "Tommy Thompson Park, ON, Canada",
    habitat: ["open water"],
    notes: "Quite common when I went to Lake Erie and Lake Ontario. Usually winters on the ocean in the Northeast.",
    photos: [{ file: "redMergM.JPG", caption: "4/3/2023" },
            { file: "redMergF.JPG", caption: "4/3/2023" }],
    videoUrl: ""
  },
  {
    commonName: "American Tree Sparrow",
    scientificName: "Spizelloides arborea",
    dateFirstSeen: "2023-04-03",
    location: "Tommy Thompson Park, ON, Canada",
    habitat: ["open woods"],
    notes: "Common in the North, uncommon here in Virginia. At least one is spotted every year in Huntley Meadows.",
    photos: [{ file: "ameriTree.JPG", caption: "Feeding on the ground" }],
    videoUrl: ""
  },
  {
    commonName: "Long-tailed Duck",
    scientificName: "Clangula hyemalis",
    dateFirstSeen: "2023-04-03",
    location: "Tommy Thompson Park, ON, Canada",
    habitat: ["open water"],
    notes: "Quite common when I went to Lake Ontario. Usually winters on the ocean in the Northeast.",
    photos: [{ file: "longTM.JPG", caption: "4/3/2023" },
            { file: "longTF.JPG", caption: "4/3/2023" },
            { file: "longTRaft.JPG", caption: "4/3/2023" }],
    videoUrl: ""
  },
  {
    commonName: "Common Goldeneye",
    scientificName: "Bucephala clangula",
    dateFirstSeen: "2023-04-03",
    location: "Tommy Thompson Park, ON, Canada",
    habitat: ["open water"],
    notes: "Quite common when I went to Lake Ontario. Usually winters on the ocean in the Northeast.",
    photos: [{ file: "goldeneye.JPG", caption: "4/3/2023" },
            { file: "goldeneyeF.JPG", caption: "4/3/2023" },
            { file: "goldeneyeWeird.JPG", caption: "4/3/2023" }],
    videoUrl: ""
  },
  {
    commonName: "Common Loon",
    scientificName: "Gavia immer",
    dateFirstSeen: "2023-04-06",
    location: "Presque Isle State Park, PA, USA",
    habitat: ["open water"],
    notes: "Quite common when I went to Lake Erie. An uncommon winter migrant to Virginia, usually winters in the bay. A few fly over and spend time on the river.",
    photos: [{ file: "loon.JPG", caption: "4/6/2023" }],
    videoUrl: ""
  },
  {
    commonName: "Wild Turkey",
    scientificName: "Meleagris gallopavo",
    dateFirstSeen: "2023-04-06",
    location: "Presque Isle State Park, PA, USA",
    habitat: ["forest"],
    notes: "Uncommon here in Virginia. Usually seen in Huntley Meadows. Very common in Cambridge, MA where there were turkeys all over the streets and in Harvard Yard. There was also a time in Mckee-Beshers where I remember a turkey flying over me and I could hear how heavy its wingbeats were.",
    photos: [{ file: "tom.JPG", caption: "4/6/2023" },
            { file: "hen.JPG", caption: "4/6/2023" }],
    videoUrl: ""
  },
  {
    commonName: "Blue Rock Thrush",
    scientificName: "Monticola solitarius",
    dateFirstSeen: "2022-07-18",
    location: "Pension, Jeju-do, South Korea",
    habitat: ["coast"],
    notes: "Common on rocky shores in Korea. A small, blue thrush that I was lucky to see right near our hotel.",
    photos: [],
    videoUrl: ""
  },
    {
    commonName: "Warbling White-eye",
    scientificName: "Zosterops japonicus",
    dateFirstSeen: "2022-07-19",
    location: "Gotjawal Provincial Park, Jeju-do, South Korea",
    habitat: ["forest"],
    notes: "Common in the southern part of Korea, especially in Jeju-do. As the name suggests, their songs are very nice.",
    photos: [{ file: "warbling.JPG", caption: "In Holly Tree, backyard" }],
    videoUrl: ""
  },
  {
    commonName: "Lesser Cuckoo",
    scientificName: "Cuculus poliocephalus",
    dateFirstSeen: "2022-07-19",
    location: "Gotjawal Provincial Park, Jeju-do, South Korea",
    habitat: ["forest"],
    notes: "Uncommon migrant in Korea. Their songs are five parted, with the fourth phrase slightly higher than the rest. Looks almost identical to the Common Cuckoo",
    photos: [],
    videoUrl: ""
  },
  {
    commonName: "Japanese Bush Warbler",
    scientificName: "Horornis diphone",
    dateFirstSeen: "2022-07-19",
    location: "Gotjawal Provincial Park, Jeju-do, South Korea",
    habitat: ["forest"],
    notes: "Common in the southern part of Korea, especially in Jeju-do. They have a distinctive song that sounds almost like an explosion after winding up.",
    photos: [],
    videoUrl: ""
  },
  {
    commonName: "Pacific Swift",
    scientificName: "Apus pacificus",
    dateFirstSeen: "2022-07-20",
    location: "Mara-do, Jeju-do, South Korea",
    habitat: ["cliffs"],
    notes: "Common on rocky coasts in Korea. There were at least 60 of them feeding over the skies of Mara Island. I believe they were breeding on the rocky cliffs of the island. Their white rump is distinctive.",
    photos: [{ file: "pacificSwift.JPG", caption: "Flock riding the high winds of the ocean" }],
    videoUrl: ""
  },
  {
    commonName: "Pleske's Grasshopper Warbler",
    scientificName: "Helopsaltes pleskei",
    dateFirstSeen: "2022-07-20",
    location: "Mara-do, Jeju-do, South Korea",
    habitat: ["scrub"],
    notes: "Common in certain islands in Korea. I visited Mara Island, the southernmost point in Korea, and there were at least a dozen birds singing their laser like songs. Sadly could not photograph one.",
    photos: [],
    videoUrl: ""
  },
  {
    commonName: "Peregrine Falcon",
    scientificName: "Falco peregrinus",
    dateFirstSeen: "2022-07-20",
    location: "Mara-do, Jeju-do, South Korea",
    habitat: ["cliffs"],
    notes: "Common in the southern part of Korea, especially in Jeju-do. As the name suggests, their songs are very nice.",
    photos: [{ file: "peregrine.JPG", caption: "In Holly Tree, backyard" }],
    videoUrl: ""
  },
  {
    commonName: "Black-faced Spoonbill",
    scientificName: "Platalea minor",
    dateFirstSeen: "2022-08-13",
    location: "Ganghwa-do Mudflats, Incheon, South Korea",
    habitat: ["mudflat"],
    notes: "An endangered shorebird in Korea, with only about 10,000 individuals in the wild. Common on Ganghwa Island during migration season.",
    photos: [{ file: "spoonbill.JPG", caption: "Initially thought this was an Egret before inspecting it closer. The only Spoonbill I saw that day" }],
    videoUrl: ""
  },
  {
    commonName: "Common Greenshank",
    scientificName: "Tringa nebularia",
    dateFirstSeen: "2022-08-13",
    location: "Ganghwa-do Mudflats, Incheon, South Korea",
    habitat: ["mudflat"],
    notes: "A common migrant in Korea. Frequents mudflats and is comparable to Yellowlegs back in Virginia.",
    photos: [{ file: "greenshank.JPG", caption: "Walking around and probing the mud for food" }],
    videoUrl: ""
  },
  {
    commonName: "Medium Egret",
    scientificName: "Ardea intermedia",
    dateFirstSeen: "2022-08-13",
    location: "Ganghwa-do South Fields, Incheon, South Korea",
    habitat: ["marsh", "farmland"],
    notes: "Common in farmland in Korea. Looks like a mix between a Cattle Egret and Great Egret",
    photos: [{ file: "mediumEgret.JPG", caption: "Feeding in a sea of rice" },
            { file: "mediumFlock.JPG", caption: "Large flock of Medium Egrets on Ganghwa Island. A Great Egret is walking in the front center of the photo" }],
    videoUrl: ""
  },
  {
    commonName: "Eastern Cattle-Egret",
    scientificName: "Ardea coromanda",
    dateFirstSeen: "2022-08-13",
    location: "Ganghwa-do South Fields, Incheon, South Korea",
    habitat: ["farmland"],
    notes: "Common in agricultural lands of Korea. Found many on Ganghwa Island. Stockier than Medium Egrets, and breeding plumage shows brown coloring",
    photos: [{ file: "easternCattle.JPG", caption: "Faraway flock resting in a raised part of the rice fields" }],
    videoUrl: ""
  },
  {
    commonName: "Pectoral Sandpiper",
    scientificName: "Calidris melanotos",
    dateFirstSeen: "2022-08-24",
    location: "Huntley Meadows, VA, USA",
    habitat: ["mudflat", "marsh"],
    notes: "An uncommon migrant to the area. Have only seen once. Similar to Yellowlegs, but is browner and does not have a white eyering",
    photos: [{ file: "pectoral.JPG", caption: "Feeding in the mudflats" }],
    videoUrl: ""
  },
  {
    commonName: "Semipalmated Sandpiper",
    scientificName: "Calidris pusilla",
    dateFirstSeen: "2022-08-24",
    location: "Huntley Meadows, VA, USA",
    habitat: ["mudflat"],
    notes: "A common migrant in the area. Frequents mudflats in marshes and rivers. Compared to Least Sandpiper, has black legs and is grayer",
    photos: [{ file: "semiSand.JPG", caption: "A flock feeding on mudflats" }],
    videoUrl: ""
  },
  {
    commonName: "Long-billed Dowitcher",
    scientificName: "Limnodromus scolopaceus",
    dateFirstSeen: "2022-08-24",
    location: "Huntley Meadows, VA, USA",
    habitat: ["mudflat"],
    notes: "A rare vagrant in the area. Have only seen once in Huntley Meadows during the Fall. Has more extensive barring and a darker chestnut color compared to the Short-bill.",
    photos: [{ file: "longDowitcher.JPG", caption: "Probing the mud at Huntley Meadows" }],
    videoUrl: ""
  },
  {
    commonName: "Bald Eagle",
    scientificName: "Haliaeetus leucocephalus",
    dateFirstSeen: "2021-02-06",
    location: "Huntley Meadows Hike & Bike, VA, USA",
    habitat: ["river"],
    notes: "Our national symbol. Quite common year-round resident along the Potomac. Nesting pairs exist in Dyke Marsh and Occoquan.",
    photos: [{ file: "baldEagle.JPG", caption: "A pair resting in a Sweetgum tree" }],
    videoUrl: ""
  },
  {
    commonName: "Ring-necked Duck",
    scientificName: "Aythya collaris",
    dateFirstSeen: "2021-02-14",
    location: "Patuxent Research Wildlife Refuge, MD, USA",
    habitat: ["river"],
    notes: "Uncommon winter migrant to the area. Prefers calmer waters compared to the other diving ducks. Its gray sides and ring on its bill are distinctive.",
    photos: [{ file: "ringNeck.JPG", caption: "Floating on the waters near Great Falls" }],
    videoUrl: ""
  },
    {
    commonName: "American Pipit",
    scientificName: "Anthus rubescens",
    dateFirstSeen: "2021-02-20",
    location: "Sandy Point State Park, MD, USA",
    habitat: ["beach", "open field"],
    notes: "Have only seen once. I know that these birds like bare ground, like beaches or agricultural fields.",
    photos: [{ file: "pipit.JPG", caption: "In Holly Tree, backyard" }],
    videoUrl: ""
  },
  {
    commonName: "Horned Grebe",
    scientificName: "Podiceps auritus",
    dateFirstSeen: "2021-02-20",
    location: "Quiet Waters Park, MD, USA",
    habitat: ["open water"],
    notes: "Have only seen once. I know that these birds like bare ground, like beaches or agricultural fields.",
    photos: [{ file: "grebe.JPG", caption: "Winter bird floating in the water." }],
    videoUrl: ""
  },
    {
    commonName: "White Wagtail",
    scientificName: "Motacilla alba",
    dateFirstSeen: "2022-07-01",
    location: "Odaesan National Park, Gangwon-do, South Korea",
    habitat: ["river"],
    notes: "Supposedly quite common in streams and riparian areas in Korea, but I have only seen twice. Maybe I am overlooking them.",
    photos: [{ file: "wag.JPG", caption: "In Holly Tree, backyard" }],
    videoUrl: ""
  },
  {
    commonName: "Eurasian Nuthatch",
    scientificName: "Sitta europaea",
    dateFirstSeen: "2022-07-01",
    location: "Odaesan National Park, Gangwon-do, South Korea",
    habitat: ["forest"],
    notes: "Common in the mountains of Korea. Associates with Asian Tits in small foraging flocks.",
    photos: [{ file: "eurasianNuthatch.JPG", caption: "Sitting on a rock by a path" }],
    videoUrl: ""
  },
  {
    commonName: "Eastern Crowned Warbler",
    scientificName: "Phylloscopus coronatus",
    dateFirstSeen: "2022-07-01",
    location: "Odaesan National Park, Gangwon-do, South Korea",
    habitat: ["forest"],
    notes: "Common in the mountains of Korea. Was singing its song in a small tree deep in the mountains.",
    photos: [],
    videoUrl: ""
  },
  {
    commonName: "Varied Tit",
    scientificName: "Sittiparus varius",
    dateFirstSeen: "2022-07-01",
    location: "Odaesan National Park, Gangwon-do, South Korea",
    habitat: ["forest"],
    notes: "Uncommon in the mountains of Korea. Associates with Asian Tits in small foraging flocks. Note the chestnut belly.",
    photos: [{ file: "variedTit.JPG", caption: "Calling on a wire in a clearing" }],
    videoUrl: ""
  },
  {
    commonName: "Yellow-throated Bunting",
    scientificName: "Emberiza elegans",
    dateFirstSeen: "2022-07-01",
    location: "Odaesan National Park, Gangwon-do, South Korea",
    habitat: ["meadow"],
    notes: "Supposedly quite common in meadows in Korea, but I have only seen once. Used to be called the Elegant Bunting, and it is quite a pretty little bird.",
    photos: [{ file: "yellowBunting.JPG", caption: "Sitting in a tree" }],
    videoUrl: ""
  },
    {
    commonName: "Blue-and-white Flycatcher",
    scientificName: "Cyanoptila cyanomelana",
    dateFirstSeen: "2022-07-01",
    location: "Odaesan National Park, Gangwon-do, South Korea",
    habitat: ["forest", "river"],
    notes: "Uncommon. To my understanding, they prefer to be near water. Reminds me of Black-throated Blue Warblers in America.",
    photos: [{ file: "blue&white.JPG", caption: "In Holly Tree, backyard" },
            { file: "blue&whiteF.JPG", caption: "In Holly Tree, backyard" }],
    videoUrl: ""
  },
  {
    commonName: "Blue-winged Teal",
    scientificName: "Spatula discors",
    dateFirstSeen: "2025-04-19",
    location: "Mckee Beshers Hughes Hollow, MD, USA",
    habitat: ["marsh"],
    notes: "A long time nemesis bird. Saw through the scope of a fellow birdwatcher far out in the eastern marsh of the park",
    photos: [{ file: "blueTeal.JPG", caption: "In Holly Tree, backyard" }],
    videoUrl: ""
  },
  {
    commonName: "Northern Pintail",
    scientificName: "Anas acuta",
    dateFirstSeen: "2020-12-19",
    location: "Huntley Meadows, VA, USA",
    habitat: ["marsh"],
    notes: "Common in places like Huntley Meadows in the late fall and early winter. It's always a treat to see the Pintails. Apparently they also taste the best?",
    photos: [
              { file: "pintailM.JPG", caption: "In Holly Tree, backyard" },
              { file: "pintailF.JPG", caption: "In Holly Tree, backyard" }
            ],
    videoUrl: ""
  },
    {
    commonName: "Gadwall",
    scientificName: "Mareca strepera",
    dateFirstSeen: "2021-01-24",
    location: "Huntley Meadows, VA, USA",
    habitat: ["marsh"],
    notes: "Common in places like Huntley Meadows. I don't know what it is, but Gadwalls look boring in a way.",
    photos: [{ file: "gad.JPG", caption: "In Holly Tree, backyard" }],
    videoUrl: ""
  },
    {
    commonName: "American Wigeon",
    scientificName: "Mareca americana",
    dateFirstSeen: "2021-12-19",
    location: "Twin Lakes Preserve, NY, USA",
    habitat: ["marsh"],
    notes: "It was a very cold evening in Long Island. I saw that there was a pond on the road we were traveling on, so I asked if I could go birdwatching in the pond. Surprisingly, there were many ducks, geese, and even swans there. Amongst all the ducks, there was a lone American Wigeon.",
    photos: [{ file: "wig.JPG", caption: "In Holly Tree, backyard" }],
    videoUrl: ""
  },
  {
    commonName: "Mute Swan",
    scientificName: "Cygnus olor",
    dateFirstSeen: "2021-12-19",
    location: "Twin Lakes Preserve, NY, USA",
    habitat: ["marsh"],
    notes: "A common invasive species in the Northeast. Still, a beautiful bird. Saw along with the American Wigeon in Long Island",
    photos: [{ file: "muteSwan.JPG", caption: "Elegantly floating on the water" }],
    videoUrl: ""
  },
    {
    commonName: "Northern Shoveler",
    scientificName: "Spatula clypeata",
    dateFirstSeen: "2020-12-19",
    location: "Huntley Meadows, VA, USA",
    habitat: ["marsh"],
    notes: "Common in Huntley, slowly swaying its beak in the water in large flocks.",
    photos: [
        { file: "shov.JPG"},
        { file: "shovFlock.JPG"}
    ],
    videoUrl: ""
  },
  {
    commonName: "American Robin",
    scientificName: "Turdus migratorius",
    dateFirstSeen: "2020-05-01",
    location: "Backyard, VA, USA",
    habitat: ["urban", "forest"],
    notes: "A very common backyard bird in the area. Forms huge flocks in the Winter and travels around in search of berries. Associates with Cedar Waxwings in my neighborhood. In the summer, many nest in my neighborhood and interestingly sing at dusk.",
    photos: [{ file: "AmericanRobin.JPG", caption: "In Holly Tree, backyard" }],
    videoUrl: ""
  },
  {
    commonName: "Northern Cardinal",
    scientificName: "Cardinalis cardinalis",
    dateFirstSeen: "2020-05-01",
    location: "Backyard, VA, USA",
    habitat: ["urban", "scrub"],
    notes: "A very common backyard bird in the area. The bright red male and understated female bring a spark of life to the Winter. It is one of the first birds to sing in the Spring.",
    photos: [{file: "cardinalM.JPG", caption: "A pair in the winter showing off their crimson plumage"}],
    videoUrl: ""
  },
  {
    commonName: "Gray Catbird",
    scientificName: "Dumetella carolinensis",
    dateFirstSeen: "2020-05-01",
    location: "Backyard, VA, USA",
    habitat: ["urban", "scrub"],
    notes: "A very common bird in bushy areas in both urban neighborhoods and parks. Differentiated from the Mockingbird with its song that repeats phrases only once. Also makes catlike noises. A couple pairs nest in my neighborhood. A cute looking bird and the harbinger of Spring",
    photos: [{file: "catbird.JPG", caption: "Singing on a low branch"}],
    videoUrl: ""
  },
  
   {
    commonName: "Blue Jay",
    scientificName: "Cyanocitta cristata",
    dateFirstSeen: "2020-05-02",
    location: "Backyard, VA, USA",
    habitat: ["urban", "forest"],
    notes: "Uncommon backyard bird and resident of forests. Lets its presence known by being very brash and garrulous. Makes a variety of noises and is a spark of color in the Winter.",
    photos: [{file: "blueJay.JPG", caption: "A spark of bright blue in the drab winter woods"}],
    videoUrl: ""
  },
  {
    commonName: "Mourning Dove",
    scientificName: "Zenaida macroura",
    dateFirstSeen: "2020-05-02",
    location: "Backyard, VA, USA",
    habitat: ["urban", "open woods"],
    notes: "Very common backyard birds in the area. Elegant and demure birds. Their cooing is heard often throughout the Spring and Summer. Yet, they are terrible nest builders. A pair has attempted nesting under our patio 3 times and has failed all 3 times. Seeing the shattered eggs on the ground is something I will never forget.",
    photos: [{file: "mourningDove.JPG", caption: "A pair doing their courtship ritual before copulating on our porch"}],
    videoUrl: ""
  },
  {
    commonName: "Canada Goose",
    scientificName: "Branta canadensis",
    dateFirstSeen: "2020-06-20",
    location: "Huntley Meadows, VA, USA",
    habitat: ["marsh", "river", "urban"],
    notes: "Very common year-round resident in all bodies of water. A couple hundred come to my school's baseball field every morning to feed during the Winter. Their scat litters the ground on my way to school, making it almost like a minefield.",
    photos: [{file: "canadaGoose.JPG", caption: "Looking at a turtle. Maybe wondering what it would taste like"}],
    videoUrl: ""
  },
  {
    commonName: "Common Grackle",
    scientificName: "Quiscalus quiscula",
    dateFirstSeen: "2020-06-20",
    location: "Huntley Meadows, VA, USA",
    habitat: ["scrub", "urban"],
    notes: "Quite common resident bird in the area. Small flocks of about a dozen fly around in forests and fields searching for food. Their iridescent feathers make them look quite pretty.",
    photos: [{file: "commonGrackle.JPG", caption: "A garrulous flock of them calling high in a tree"}],
    videoUrl: ""
  },
  {
    commonName: "Chimney Swift",
    scientificName: "Chaetura pelagica",
    dateFirstSeen: "2020-06-20",
    location: "Backyard, VA, USA",
    habitat: ["urban"],
    notes: "Very common bird during the spring and summer. Pairs of these birds slice through the air, chattering away. They gather in large roosts beginning in August.",
    photos: [{file: "chimneySwift.JPG", caption: "Bad quality but you can see it slicing through the air, almost looks like a bat"}],
    videoUrl: ""
  },
  {
    commonName: "Northern Mockingbird",
    scientificName: "Mimus polyglottos",
    dateFirstSeen: "2020-07-03",
    location: "Dyke Marsh, VA, USA",
    habitat: ["scrub", "urban"],
    notes: "Very common resident bird. Found near open fields and lawns all across the region, singing their three parted song mocking other birds' songs. Frequently wags its tail and is quite territorial. Sometimes sings while flying.",
    photos: [{file: "mockingbird.JPG", caption: "Hanging in a low tree during the fall"}],
    videoUrl: ""
  },
   {
    commonName: "Barn Swallow",
    scientificName: "Hirundo rustica",
    dateFirstSeen: "2020-07-26",
    location: "Meadowlark Botanical Gardens, VA, USA",
    habitat: ["open field", "urban", "marsh"],
    notes: "Common summer resident in the area. Frequently nests under bridges and in manmade structures. Found darting through the air over fields and marshes in search of insects.",
    photos: [{file: "barnSwallow.JPG", caption: "A huge flock of them in Korea during August all sitting on a wire"}],
    videoUrl: ""
  },
  {
    commonName: "Turkey Vulture",
    scientificName: "Cathartes aura",
    dateFirstSeen: "2020-04-29",
    location: "Backyard, VA, USA",
    habitat: ["urban", "open field"],
    notes: "Common resident bird. Driving on the highway, I see many of them soaring in the sky and circling over spots. Their light gray undersides on the wings are distinctive.",
    photos: [{file: "turkeySoar.JPG", caption: "Soaring in the air"},
            {file: "turkeyVulture.JPG", caption: "Landed on a dumpster for some food"}],
    videoUrl: ""
  },
  {
    commonName: "Red-tailed Hawk",
    scientificName: "Buteo jamaicensis",
    dateFirstSeen: "2020-04-29",
    location: "Backyard, VA, USA",
    habitat: ["urban", "open field"],
    notes: "Uncommon hawk in the area. Frequents open areas like fields and highways. Sometimes found perched on highway signs.",
    photos: [{file: "redTail.JPG", caption: "Note the belly band of streaking and white chest"}],
    videoUrl: ""
  },
  {
    commonName: "American Crow",
    scientificName: "Corvus brachyrhynchos",
    dateFirstSeen: "2020-04-29",
    location: "Backyard, VA, USA",
    habitat: ["urban", "open field"],
    notes: "Very common in the area. Heard everyday in my neighborhood as they raid trash cans. Gathers in huge flocks in the winter and gets together in large roosts. There is one in Shirlington that has thousands of birds.",
    photos: [{file: "aCrow.JPG", caption: "A juvenile on a stadium light at my school"}],
    videoUrl: ""
  },
  {
    commonName: "Fish Crow",
    scientificName: "Corvus ossifragus",
    dateFirstSeen: "2020-04-29",
    location: "Backyard, VA, USA",
    habitat: ["urban", "river"],
    notes: "Common during the summer in all areas and in the winter near the river. Like its brother, it gets in huge flocks and roosts together during the summer. There is a large roost in Rosslyn that I used to have front seats to every night.",
    photos: [{file: "fCrow.JPG", caption: "Flock of hundreds of them taking off from their summer roost for the morning"}],
    videoUrl: ""
  },
  {
    commonName: "European Starling",
    scientificName: "Sturnus vulgaris",
    dateFirstSeen: "2020-04-30",
    location: "Backyard, VA, USA",
    habitat: ["urban"],
    notes: "Very common bird in the area, both in urban areas and in large fields. Gets together in large flocks and also makes a call similar to the Killdeer. Invasive.",
    photos: [{file: "starling.JPG", caption: "Notice the iridescent plumage"}],
    videoUrl: ""
  },
  {
    commonName: "House Sparrow",
    scientificName: "Passer domesticus",
    dateFirstSeen: "2020-04-30",
    location: "Backyard, VA, USA",
    habitat: ["urban"],
    notes: "Very common in all kinds of urban environments. Nests in any small crevice it can find. While invasive, they do add a spark of life to urban environments.",
    photos: [{file: "houseSparrow.JPG", caption: "Flock of them feeding in the brambles. Depicted here are two males"}],
    videoUrl: ""
  },
  {
    commonName: "Song Sparrow",
    scientificName: "Melospiza melodia",
    dateFirstSeen: "2020-04-30",
    location: "Backyard, VA, USA",
    habitat: ["urban", "scrub"],
    notes: "Very common backyard bird year-round in Virginia. It is one of the first singers of spring. Associates with White-throated Sparrows during the winter.",
    photos: [{file: "songSparrow.JPG", caption: "Singing in a low tree"}],
    videoUrl: ""
  },
  {
    commonName: "Carolina Wren",
    scientificName: "Thryothorus ludovicianus",
    dateFirstSeen: "2020-04-30",
    location: "Backyard, VA, USA",
    habitat: ["urban", "scrub"],
    notes: "Very common resident bird in the area. Its tea-kettle song is heard early in the morning during the spring and early summer. The male and female frequently duets, with the male singing and female making a trilling sound",
    photos: [{file: "carolinaWren.JPG", caption: "Was duetting in the underbrush. Hard to photograph as it constantly moves around"}],
    videoUrl: ""
  },
  {
    commonName: "Rock Pigeon",
    scientificName: "Columba livia",
    dateFirstSeen: "2020-04-30",
    location: "Backyard, VA, USA",
    habitat: ["urban"],
    notes: "Not much to say about the humble pigeon. Common in cities because people used to keep them as pets or for food. Quite fast fliers",
    photos: [{file: "pigeon.JPG", caption: "In their natural habitat, the streets of NYC"}],
    videoUrl: ""
  },
  {
    commonName: "Great Blue Heron",
    scientificName: "Ardea herodias",
    dateFirstSeen: "2020-05-25",
    location: "Huntley Meadows, VA, USA",
    habitat: ["marsh", "river", "open water"],
    notes: "Very common in large bodies of water, whether that be marshes or even ponds. A large bird that harpoons for fish",
    photos: [{file: "bheron.JPG"}],
    videoUrl: ""
  },
  {
    commonName: "Painted Bunting",
    scientificName: "Passerina ciris",
    dateFirstSeen: "2021-01-16",
    location: "Great Falls Tavern, MD, USA",
    habitat: ["scrub", "forest"],
    notes: "The male is an incredible blend of a rainbow of pastel colors. Came as a vagrant in 2021 to Great Falls on the Maryland side. Spent an hour photographing him as he worked through the brambles.",
    photos: [{file:"paintedB.JPG"}],
    videoUrl: ""
  },
  {
    commonName: "Belted Kingfisher",
    scientificName: "Megaceryle alcyon",
    dateFirstSeen: "2020-12-25",
    location: "Huntley Meadows, VA, USA",
    habitat: ["marsh", "swamp", "river"],
    notes: "Rattling call announced it before I spotted it — perched on a dead branch over the creek, then plunged headfirst for a fish. Females have the rufous belly band.",
    photos: [{ file: "beltedM.JPG"},
            { file: "beltedF.JPG"},
            { file: "beltedBack.JPG"}],
    videoUrl: ""
  },
  {
    commonName: "Red-flanked Bluetail",
    scientificName: "Tarsiger cyanurus",
    dateFirstSeen: "2026-01-02",
    location: "Great Falls Park, VA, USA",
    habitat: ["forest"],
    notes: "Vagrant from East Asia. Found in the brambles right by the northernmost parking lot.",
    photos: [{file: "RedFlankedBluetail.JPG"}],
    videoUrl: ""
  },
  {
    commonName: "Wood Duck",
    scientificName: "Aix sponsa",
    dateFirstSeen: "2021-01-10",
    location: "Theodore Roosevelt Island, VA, USA",
    habitat: ["swamp", "marsh"],
    notes: "Drake in full breeding plumage. The iridescent green, burgundy, and white face pattern looks almost artificial — like a decoy come to life.",
    photos: [{ file: "woodD.JPG"},
            { file: "woodDflock.JPG"}],
    videoUrl: ""
  },
  {
    commonName: "Purple Finch",
    scientificName: "Haemorhous purpureus",
    dateFirstSeen: "2026-01-17",
    location: "Dyke Marsh, VA, USA",
    habitat: ["forest"],
    notes: "My nemesis bird for a long while. Was on the hunt for an Orange-crowned Warbler when I stumbled upon a flock of Purple Finches. Larger and more red than I imagined.",
    photos: [
      {file: "PurpleFinchMale.JPG"}, 
      {file: "PurpleFinchFemale.JPG"}
    ],
    videoUrl: ""
  },
   {
    commonName: "Caspian Tern",
    scientificName: "Hydroprogne caspia",
    dateFirstSeen: "2026-08-08",
    location: "Dyke Marsh, VA, USA",
    habitat: ["river"],
    notes: "My nemesis bird for a long while. Was on the hunt for an American Avocet and Hudsonian Whimbrel when I saw a couple of these large white birds dancing in the sky over the river.",
    photos: [{file: "caspian.JPG", caption:"Resting on a mudflat"}],
    videoUrl: ""
  },
  {
    commonName: "Ruby-throated Hummingbird",
    scientificName: "Archilochus colubris",
    dateFirstSeen: "2020-08-14",
    location: "Central Library, VA, USA",
    habitat: ["urban", "open woods"],
    notes: "First hummingbird ever — appeared at the salvia in late August. The gorget only flashes red at the right angle; otherwise appears dark.",
    photos: [{ file: "hum.JPG"},
            { file: "humF.JPG"}],
    videoUrl: ""
  },
  {
    commonName: "Eastern Bluebird",
    scientificName: "Sialia sialis",
    dateFirstSeen: "2020-09-19",
    location: "Meadowlark Botanical Gardens, VA, USA",
    habitat: ["open field"],
    notes: "Meadowlark was where.",
    photos: [{ file: "EasternBluebird.JPG"}],
    videoUrl: ""
  },
  {
    commonName: "Northern Yellow Warbler",
    scientificName: "Setophaga aestiva",
    dateFirstSeen: "2021-05-22",
    location: "Dyke Marsh, VA, USA",
    habitat: ["open woods", "swamp"],
    notes: "A common migrant to the area but an uncommon breeder. Found often near bodies of water in willows. Its sweet song brightens any day in the Spring",
    photos: [{file:"YellowWarbler.JPG", caption: "Singing in its breeding grounds in Massachussetts"}],
    videoUrl: ""
  },
  {
    commonName: "Northern House Wren",
    scientificName: "Troglodytes aedon",
    dateFirstSeen: "2021-05-22",
    location: "Fort CF Smith Park, VA, USA",
    habitat: ["open woods", "urban"],
    notes: "A common bird that lives in open areas and in neighborhoods. It is a loud and constant singer but hard to see.",
    photos: [{file:"houseWren.JPG", caption: "Singing in a willow tree"}],
    videoUrl: ""
  },
   {
    commonName: "Tree Swallow",
    scientificName: "Tachycineta bicolor",
    dateFirstSeen: "2021-04-04",
    location: "Huntley Meadows, VA, USA",
    habitat: ["forest", "open water", "open field"],
    notes: "Very common migrant and breeding bird in the area. Frequently uses Bluebird boxes for breeding. Feeds over meadows, open fields, bodies of water, and marshes.",
    photos: [{file:"TreeSwallow.JPG", caption: "Cutely fluffed up on a parking sign in the cool morning"}],
    videoUrl: ""
  },
   {
    commonName: "Worm-eating Warbler",
    scientificName: "Helmitheros vermivorum",
    dateFirstSeen: "2025-09-09",
    location: "Monticello Park, VA, USA",
    habitat: ["forest"],
    notes: "Went out in the late afternoon after a long day of studying for some fall migration birding. The woods were very quite, with there only being one Magnolia Warbler. While sitting on a bench getting ready to head out, I spotted a bird high in the treetops. Turned out to be this Worm-eating Warbler.",
    photos: [{file:"Wormie.JPG"}],
    videoUrl: ""
  },
  {
    commonName: "Blue-headed Vireo",
    scientificName: "Vireo solitarius",
    dateFirstSeen: "2025-10-26",
    location: "Mason District Park, VA, USA",
    habitat: ["forest"],
    notes: "Uncommon bird during migration season. Migrates quite early, in late March and April, same season as the Waterthrushes and Pine & Palm Warblers. Saw one in late October associating with Chickadees and Kinglets in a foraging flock",
    photos: [{file:"blueHeaded.JPG", caption: "Feeding in a mixed species flock, blue head and white spectacles are clearly visible"}],
    videoUrl: ""
  },
    {
    commonName: "Dollarbird",
    scientificName: "Eurystomus orientalis",
    dateFirstSeen: "2025-07-19",
    location: "Changgyeonggung Palace, Seoul, South Korea",
    habitat: ["forest"],
    notes: "It was a hot day. I was walking along a path in the park when I heard some weird sounds. I looked up, and there was a whole family of Dollarbirds in a tree.",
    photos: [{file:"dollarbird.JPG"}],
    videoUrl: ""
  },
    {
    commonName: "Grasshopper Sparrow",
    scientificName: "Ammodramus savannarum",
    dateFirstSeen: "2025-07-04",
    location: "Manassas Battlefield Brawner Farm, VA, USA",
    habitat: ["open field"],
    notes: "A bird I had been wanting to see for a long time. Heard about there being an abundance of Grasshopper Sparrows in this park, so I headed there as soon as possible. They were all over the park, singing their buzzy songs. Yet, they were quite hard to see.",
    photos: [{file:"grasshoppersparrow.JPG"}],
    videoUrl: "https://www.youtube.com/embed/DqEm_EjREFU"
  },
  {
    commonName: "Bobolink",
    scientificName: "Dolichonyx oryzivorus",
    dateFirstSeen: "2025-05-11",
    location: "Meadowood Mustang Trailhead, VA, USA",
    habitat: ["open field"],
    notes: "An uncommon migrant in the area. Only found in large, open meadows like Manssass Battlefield or Meadowood Recreation Area. A handsome bird with a jumbled song.",
    photos: [{file:"bobo.JPG", caption: "Male singing on top of a bush"}],
    videoUrl: ""
  },
  {
    commonName: "American Kestrel",
    scientificName: "Falco sparverius",
    dateFirstSeen: "2024-09-21",
    location: "Meadowood Mustang Trailhead, VA, USA",
    habitat: ["open field"],
    notes: "Rare. A small falcon found in large open fields that have snags for nesting.",
    photos: [{file:"kestrel.JPG", caption:"A colorful and handsome little falcon resting at the top of a snag"}],
    videoUrl: ""
  },
  {
    commonName: "Bay-breasted Warbler",
    scientificName: "Setophaga castanea",
    dateFirstSeen: "2024-09-21",
    location: "Meadowood Mustang Trailhead, VA, USA",
    habitat: ["forest"],
    notes: "Uncommon. Usually shows up during the second and third weeks of May to Virginia. Has a similar song to the Black-and-white and Cape May. Hangs out at the tops of trees",
    photos: [{file:"bayBreast.JPG", caption:"Foraging in a low tree"}],
    videoUrl: ""
  },
    {
    commonName: "Purple Gallinule",
    scientificName: "Porphyrio martinica",
    dateFirstSeen: "2025-04-19",
    location: "Mckee Beshers Hughes Hollow, MD, USA",
    habitat: ["marsh"],
    notes: "A vagrant species from much further south. Heard reports about it and had to go see it. Got quite close and was very colorful. Its feet were huge and it had a habit of flicking its tail constantly.",
    photos: [{file:"purpleG.JPG"}],
    videoUrl: ""
  },
  {
    commonName: "Northern Harrier",
    scientificName: "Circus hudsonius",
    dateFirstSeen: "2025-06-20",
    location: "Old North Bridge, MA, USA",
    habitat: ["marsh", "open field"],
    notes: "Rare in Virginia but more common farther up north. A large bird of prey with a white rump. Flies over open areas.",
    photos: [{file:"harrier.JPG", caption:"Being chased by a Kingbird"}],
    videoUrl: ""
  },
    {
    commonName: "Piping Plover",
    scientificName: "Charadrius melodus",
    dateFirstSeen: "2024-07-28",
    location: "Wells Reserve at Laudholm, ME, USA",
    habitat: ["beach"],
    notes: "On a roadtrip all the way to Acadia National Park. Knew that there were Pipers on the way so I had to stop by. Initially had no luck, only finding a Semipalmated Plover. I went in a little further to a more secluded part of the beach and found one juvenile foraging. Very cute seeing in person.",
    photos: [{file:"piper.JPG"}],
    videoUrl: "https://www.youtube.com/embed/tUHagSJ6cTo"
  },
  {
    commonName: "Eastern Marsh Wren",
    scientificName: "Cistothorus palustris",
    dateFirstSeen: "2024-07-28",
    location: "Newbury Salt Marsh, MA, USA",
    habitat: ["marsh"],
    notes: "An uncommon resident bird in the area. Hard to see as it quickly moves in the underbrush of marshes",
    photos: [{file:"marshW.JPG", caption: "Singing and skulking in the underbrush"}],
    videoUrl: ""
  },
    {
    commonName: "Seaside Sparrow",
    scientificName: "Ammospiza maritima",
    dateFirstSeen: "2024-07-27",
    location: "Hammonasset Beach State Park, CT, USA",
    habitat: ["beach"],
    notes: "On a roadtrip all the way to Acadia National Park. Saw a couple on rocky areas and cliffs by the seaside.",
    photos: [{file:"seasideS.JPG"}],
    videoUrl: ""
  },
    {
    commonName: "Willow Flycatcher",
    scientificName: "Empidonax traillii",
    dateFirstSeen: "2024-07-27",
    location: "Hammonasset Beach State Park, CT, USA",
    habitat: ["swamp"],
    notes: "On a roadtrip all the way to Acadia National Park. Heard the wheezy fitz-bew as I got out of the car in the parking lot of the park.",
    photos: [{file:"willowF.JPG"}],
    videoUrl: ""
  },
   {
    commonName: "Common Tern",
    scientificName: "Sterna hirundo",
    dateFirstSeen: "2024-07-27",
    location: "Hammonasset Beach State Park, CT, USA",
    habitat: ["beach"],
    notes: "There was a flock of them far out on the rocks in the ocean",
    photos: [{file:"commonT.JPG"}],
    videoUrl: ""
  },
     {
    commonName: "Tennessee Warbler",
    scientificName: "Leiothlypis peregrina",
    dateFirstSeen: "2024-05-11",
    location: "Meadowood Mustang Trailhead, VA, USA",
    habitat: ["forest", "swamp"],
    notes: "Heard but did not see the bird in a swampy area in the park right by some development",
    photos: [],
    videoUrl: ""
  },
  {
    commonName: "Magnolia Warbler",
    scientificName: "Setophaga magnolia",
    dateFirstSeen: "2024-05-11",
    location: "Meadowood Mustang Trailhead, VA, USA",
    habitat: ["forest", "swamp"],
    notes: "Heard but did not see the bird in a swampy area in the park right by some development",
    photos: [],
    videoUrl: ""
  },
  {
    commonName: "Canvasback",
    scientificName: "Aythya valisineria",
    dateFirstSeen: "2024-01-27",
    location: "Mason Neck State Park, VA, USA",
    habitat: ["open water"],
    notes: "Right at the head of the bayview trail, there was a raft of them on the bay",
    photos: [{file:"canvas.JPG"}],
    videoUrl: ""
  },
  {
    commonName: "Yellow-throated Warbler",
    scientificName: "Setophaga dominica",
    dateFirstSeen: "2022-04-30",
    location: "Mason Neck State Park, VA, USA",
    habitat: ["river", "open woods"],
    notes: "Have only seen once. Migrates early in the season and breeds in riparian woods. Found at Mason Neck State Park, although I do know a few breed in Occoquan NWR.",
    photos: [],
    videoUrl: ""
  },
  {
    commonName: "Tundra Swan",
    scientificName: "Cygnus columbianus",
    dateFirstSeen: "2021-12-29",
    location: "Mason Neck Great Marsh Trail, VA, USA",
    habitat: ["open water", "marsh"],
    notes: "Found a large flock wintering at Mason Neck on the Great Marsh Trail. Large white birds on the water.",
    photos: [{file:"tundra.JPG"}],
    videoUrl: ""
  },
];
