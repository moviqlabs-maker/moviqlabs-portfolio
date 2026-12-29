const videos = [
  {
    "name": "Cashew.mp4",
    "id": "1WVcGIlkzGi3plfSy0oEyD-Dm3Ke7vG8w",
    "group": "Local",
    "folder": "Cashew",
    "title": "Cashew — Wings Over the City"
  },
  {
    "name": "Free Trial.mp4",
    "id": "1AEsweZ8ev4EaU5BPhr3WHAl2OszrE9uo",
    "group": "International",
    "folder": "Projects",
    "title": "Free Trial — The Hard-Hat Pitch",
    "category": "UGC talking heads"
  },
  {
    "name": "Pixar.mp4",
    "id": "1d4qKe4JhwVuMVPyO7821fyRtIqhUOFX1",
    "group": "International",
    "folder": "Projects",
    "title": "Stop Thieves Before They Strike",
    "category": "AI Pixar and Cartoon Animations"
  },
  {
    "name": "reel final.mp4",
    "id": "1BjiY6m-OtmySRkEpSqxQwNEX4ox2rS88",
    "group": "International",
    "folder": "Projects",
    "title": "Blue & Green — Abstract Reel",
    "category": "Other Creative Edits"
  },
  {
    "name": "Sample final.mp4",
    "id": "1pXkuRU-vgbA17JBWJnYHq33DBcQIxt6y",
    "group": "International",
    "folder": "Projects",
    "title": "A Conversation at the Sports Ground",
    "category": "UGC talking heads"
  },
  {
    "name": "skeleton AI.mp4",
    "id": "1yYUVMAEupalqLTJBpEOESnUVXMIoZLP3",
    "group": "International",
    "folder": "Projects",
    "title": "Better Sleep, Told by a Skeleton",
    "category": "AI Pixar and Cartoon Animations"
  },
  {
    "name": "V7.mp4",
    "id": "1gZYPorJGjfP6lcSuIXbqqdLiFk4OZrSu",
    "group": "International",
    "folder": "Projects",
    "title": "Car Security — Your Alarm Alone",
    "category": "E-commerce Videos"
  },
  {
    "name": "Alpenfaser _ Musselin-Decke _ Batch - 52 _ V2.mp4",
    "id": "15W-nGDv3uSD8Fy4zeVCYHURF47mEAOy9",
    "group": "International",
    "folder": "Frame ",
    "title": "Alpenfaser — Sleeping Under Muslin",
    "category": "E-commerce Videos"
  },
  {
    "name": "Henri Looman _ NTK _ H1.mp4",
    "id": "1UnIWoW6idk8c-flPkzrx5s_AvPxG4Xdf",
    "group": "International",
    "folder": "Frame ",
    "title": "Henri Looman — A Lobster in Pieces",
    "category": "E-commerce Videos"
  },
  {
    "name": "Henri Looman _ SAI _ H1.mp4",
    "id": "1avKqTphJs2jo-C60dLPX85cTU6p4lxoO",
    "group": "International",
    "folder": "Frame ",
    "title": "Henri Looman — Turn the Sound Down",
    "category": "E-commerce Videos"
  },
  {
    "name": "Henri Looman _ SAI _ H2.mp4",
    "id": "111xhz3NH9TkFdUHHJ9v1BpOJLXTUXUYl",
    "group": "International",
    "folder": "Frame ",
    "title": "Henri Looman — What Happens at 9 PM?",
    "category": "E-commerce Videos"
  },
  {
    "name": "Henri Looman _ SAI _ H5.mp4",
    "id": "1kDZlZ7OJqKrCP2c99iEwoKv7fm05H-Ut",
    "group": "International",
    "folder": "Frame ",
    "title": "Henri Looman — Three Calls About This",
    "category": "E-commerce Videos"
  },
  {
    "name": "Soft_Cotton _ Batch 11 _ V1.mp4",
    "id": "19EvXQp-7IYmPiyfUoGuXiMlvue6m7Wvb",
    "group": "International",
    "folder": "Frame ",
    "title": "Soft Cotton — Heat and Moisture",
    "category": "E-commerce Videos"
  },
  {
    "name": "edit.mp4",
    "id": "14JiOwjTeUiVVk4zoOS3AmHvh5bjs7qsx",
    "group": "International",
    "folder": "Sample cut",
    "title": "Between Sets — A Gym Edit",
    "category": "Other Creative Edits"
  },
  {
    "name": "Sample.mp4",
    "id": "1A-v5BZhRYcJkYxF-p1PYamyY3YbPjQWG",
    "group": "International",
    "folder": "Sample cut",
    "title": "A Roadside Conversation",
    "category": "Other Creative Edits"
  },
  {
    "name": "KINK.mp4",
    "id": "1qLt_N-ky4xd-pdoSKZAFjdSnapfcROJs",
    "group": "International",
    "folder": "Video Editor Test Edit 2026",
    "title": "KINK — Rings at the Table",
    "category": "Other Creative Edits"
  },
  {
    "name": "SHRINK.mp4",
    "id": "1F1ds5Ozwwu7CquAsvR3Z3BuPKuahr_81",
    "group": "International",
    "folder": "Video Editor Test Edit 2026",
    "title": "SHRINK — Close-Up Study",
    "category": "Other Creative Edits"
  },
  {
    "name": "THINK.mp4",
    "id": "1XaTCXqrwO5Ns-VaNreGPEyCgmpeuB5dJ",
    "group": "International",
    "folder": "Video Editor Test Edit 2026",
    "title": "THINK — The Sofa Scene",
    "category": "Other Creative Edits"
  },
  {
    "name": "H1.mp4",
    "id": "1OYGLqrqFnyz1Y-liSC2-HC4AI_5uRNi_",
    "group": "International",
    "folder": "Yasinda Panasara-TestTask-FBG",
    "title": "The Air Inside Your Home",
    "category": "Other Creative Edits"
  },
  {
    "name": "H2.mp4",
    "id": "1Mn6LMxNc2CeYTUfRvfguOBtJdlDo2FeY",
    "group": "International",
    "folder": "Yasinda Panasara-TestTask-FBG",
    "title": "How Dusty Is Your House?",
    "category": "Other Creative Edits"
  },
  {
    "name": "Horses.mp4",
    "id": "14OY-vTqasnjar_2O13TmgMDZTIjwgIbP",
    "group": "International",
    "folder": "Horse",
    "title": "An Encounter with a Mounted Guard",
    "category": "Other Creative Edits"
  },
  {
    "name": "Sequence 01.mp4",
    "id": "15cl9FDhcSIevuFGy5WhobTwADp67njlW",
    "group": "Local",
    "folder": "Libera",
    "title": "Libera — Collection Film"
  },
  {
    "name": "Libera Sample 2.mp4",
    "id": "11xf61peBs_7bDF8D5nWBAWlnwoYZx600",
    "group": "Local",
    "folder": "Libera",
    "title": "Libera — The Floral Shirt"
  },
  {
    "name": "Cricket animation.mp4",
    "id": "1wRrZ026Oj1RXcIfNhrO_53855aTZIojp",
    "group": "Local",
    "folder": "MovIQ",
    "title": "Cricket in Motion"
  },
  {
    "name": "MovIQ Labs.mp4",
    "id": "1kiEGFLwQ4OKq2j6N1wa8D5voZEvrWCkl",
    "group": "Local",
    "folder": "MovIQ",
    "title": "MovIQ Labs — Suit and Tie"
  },
  {
    "name": "New one.mp4",
    "id": "1PZINHtiX9Y0_v26s8WcZuL8ESdivDhPf",
    "group": "Local",
    "folder": "MovIQ",
    "title": "Pabasara Agro — On the Shop Floor"
  },
  {
    "name": "Pabasara agro_1.mp4",
    "id": "1njGNmKfu4YOAcPiccz54vQO2euEuwqAV",
    "group": "Local",
    "folder": "MovIQ",
    "title": "Pabasara Agro — The Counter Interview"
  },
  {
    "name": "Acer laptop.mp4",
    "id": "1mOyPUwq2LonDwSuyPXWeTQfs89MyBqNX",
    "group": "Local",
    "folder": "Pentium city",
    "title": "Pentium City — Acer Laptop Spotlight"
  },
  {
    "name": "Black Friday.mp4",
    "id": "1NPHrazpo22Hftg0Yszw2eTB0jOb6-pQj",
    "group": "Local",
    "folder": "Pentium city",
    "title": "Pentium City — Black Friday"
  },
  {
    "name": "Monitors.mp4",
    "id": "1qoSqG_TzJVMCnVA_8PQOAdYf4FOWKYQd",
    "group": "Local",
    "folder": "Pentium city",
    "title": "Pentium City — A Guide to Monitors"
  },
  {
    "name": "PC build final.mp4",
    "id": "17mgKCZF8DCo9hSGfB0EKsXwXG5-eWWpe",
    "group": "Local",
    "folder": "Pentium city",
    "title": "Pentium City — Inside a PC Build"
  },
  {
    "name": "Pentium city Subwoofer.mp4",
    "id": "1J7jnmmOBy38Bdua8o6Xf96ptGYUcA1QL",
    "group": "Local",
    "folder": "Pentium city",
    "title": "Pentium City — Subwoofer Spotlight"
  },
  {
    "name": "Pentium city printers-.mp4",
    "id": "1629iTb8DHImLVqT_MRzaj4WSp1H3AkWg",
    "group": "Local",
    "folder": "Pentium city",
    "title": "Pentium City — Printers",
    "thumbnail": "highlight-printers.svg"
  },
  {
    "name": "Pentium city storages.mp4",
    "id": "1dVB_kxw4B_ocWBzg9P5cnfNLU_DJ7MVa",
    "group": "Local",
    "folder": "Pentium city",
    "title": "Pentium City — Storage Solutions",
    "thumbnail": "highlight-storage.svg"
  },
  {
    "name": "Keyboards new.mp4",
    "id": "11ThmOQq2BF9G9NHZydTRGlgurRdwMkbO",
    "group": "Local",
    "folder": "Pentium city",
    "title": "Pentium City — Gaming Keyboards",
    "thumbnail": "pentium-keyboards.svg"
  }
];
