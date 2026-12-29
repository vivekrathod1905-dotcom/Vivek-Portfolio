// Row in a comments, likes or reposts list: photo in /av (empty = first letter), name, verified, real name, text, Instagram reel code
export type Row = [av: string, name: string, verified: boolean, sub: string, text: string, code: string];
// Follower: photo in /av, name, verified, role, Instagram handle (empty = no link)
export type Fan = [av: string, name: string, verified: boolean, role: string, handle: string];
// Reel card: title, views, Instagram reel code
export type Reel = [title: string, views: string, code: string];

export const direction: [string, string][] = [
  ["Brand positioning", "What you stand for, and why someone should pick you."],
  ["The hook", "The first second. It either stops the thumb or it doesn’t."],
  ["Audience and ICP", "Who it is for, what they want and what holds them back."],
  ["Story flow", "What comes next, and the reason to stay for it."],
  ["Brand persona", "How the brand talks, dresses and carries itself."],
  ["The script", "Which word stays, and which one was never needed."],
  ["Brand makeover", "A sharper look and a luxury feel, so your brand game goes up."],
  ["The last line", "Where it ends, so the brand is what they remember."],
];

export const vhsTop: Reel[] = [
  ["Udaan", "4.9M", "Da0GeVyCF_f"],
  ["Hun Hunshi Hunshilal", "1.4M", "DWYysIOiZk_"],
  ["Shahid", "1M", "DbInv69jL9J"],
];

export const hartaalTop: Reel[] = [
  ["How a film song gets made", "6.1M", "Da0IndzKm85"],
  ["Arijit Singh on killing an artist", "2M", "DcdszLDp_PD"],
  ["How Angreji Beat became an anthem", "1.8M", "DaiDlvjpJyA"],
];

export const vhsComments: Row[] = [
  ["worldofsiddharth", "worldofsiddharth", true, "Siddharth", "🙌", "DTnG0IBiFWk"],
  ["monajsingh", "monajsingh", true, "Mona Singh", "❤️❤️🙏", "DU2-TWygJ_j"],
  ["shoojitsircar", "shoojitsircar", true, "Shoojit Sircar", "👏", "DYcSsYYtBtl"],
  ["castingchhabra", "castingchhabra", true, "Mukesh Chhabra", "❤️❤️❤️", "DW1Rp1mDHJa"],
  ["raghuvanshishivani", "raghuvanshishivani", true, "Shivani Raghuvanshi", "@v1vek.wav ❤️❤️", "DYhSMcmjIYH"],
  ["ahillyeah", "ahillyeah", true, "Ahilya Bamroo", "❤️", "DYcSsYYtBtl"],
  ["poojabhamrrah", "poojabhamrrah", true, "Pooja Bhamrrah", "👏👏", "DbLef5GN0eB"],
  ["guchagurpal", "guchagurpal", true, "Gurpal Singh", "❤️", "Db_LJtRBH8j"],
  ["sibalsiddharth", "sibalsiddharth", true, "Siddharth Sibal", "❤️", "Dc8zWgxNgnQ"],
  ["tanejamainhoon", "tanejamainhoon", true, "", "@naveenkasturia", "DeJy_matovQ"],
];

export const vhsLikes: Row[] = [
  ["rajkummar_rao", "Rajkummar Rao", true, "", "liked 3 reels", "DXeeMzwDFRU"],
  ["pankajtripathi", "Pankaj Tripathi", true, "", "liked this reel", "DbvV-IbDMqD"],
  ["maakasamdilipjoshi", "Dilip Joshi", true, "", "liked this reel", "DWq1GBSlXOr"],
  ["ranvirshorey", "Ranvir Shorey", true, "", "liked this reel", "DWRDZc1DcCo"],
  ["swanandkirkire", "Swanand Kirkire", true, "", "liked this reel", "DaDGM7WNVbr"],
  ["anupsoni3", "Anup Soni", true, "", "liked this reel", "DW6ubR5DCQ8"],
  ["naveenkasturia", "Naveen Kasturia", true, "", "liked this reel", "DZ7wVOYt4aJ"],
  ["ishwaksingh", "Ishwak Singh", true, "", "liked this reel", "DW_mDfPDJkk"],
  ["jd_majethia", "JD Majethia", true, "", "liked this reel", "DW6ubR5DCQ8"],
  ["shashank_arora", "Shashank Arora", true, "", "liked this reel", "DYrwrditt_A"],
  ["anantvjoshi", "Anantvijay Joshi", true, "", "liked this reel", "DW6ubR5DCQ8"],
  ["ahillyeah", "Ahilya Bamroo", true, "", "liked this reel", "DYcSsYYtBtl"],
  ["guchagurpal", "Gurpal Singh", true, "", "liked this reel", "DTXhJPwjQAI"],
];

export const vhsFans: Fan[] = [
  ["pankajtripathi", "Pankaj Tripathi", true, "Actor", "pankajtripathi"],
  ["raodyness", "Kiran Rao", true, "Director", "raodyness"],
  ["rgvzoomin", "Ram Gopal Varma", true, "Director", "rgvzoomin"],
  ["neeraj_ghaywan", "Neeraj Ghaywan", true, "Director", "neeraj.ghaywan"],
  ["amarkaushik", "Amar Kaushik", true, "Director", "amarkaushik"],
  ["rkrkay", "Rajat Kapoor", false, "Actor, director", "rkrkay"],
  ["iamsudhirmishra", "Sudhir Mishra", false, "Director", "iamsudhirmishra"],
  ["amitvmasurkar", "Amit Masurkar", false, "Director", "amitvmasurkar"],
  ["shaunak_sen", "Shaunak Sen", false, "Director", "shaunak_sen"],
  ["vijaykrishnaac", "Vijay Krishna Acharya", true, "Director", ""],
  ["shanksthekid", "Shanker Raman", false, "Director", "shanksthekid"],
  ["sumitpurohit", "Sumit Purohit", true, "Writer, director", "sumitpurohit"],
  ["bikasmishra", "Bikas Mishra", true, "Director", "bikasmishra"],
  ["guchagurpal", "Gurpal Singh", true, "Actor", "guchagurpal"],
  ["coffee_n_cinema", "Coffee & Cinema", true, "Film page", "coffee.n.cinema"],
];

export const hartaalComments: Row[] = [
  ["raftaarmusic", "raftaarmusic", true, "Raftaar", "All the best guys", "Db8Qh7ppDg3"],
  ["amaal_mallik", "amaal_mallik", true, "Amaal Mallik", "Respect ❤️", "DdRI809OcCn"],
  ["bennydayalofficial", "bennydayalofficial", true, "Benny Dayal", "The label catalogue is prioritised always", "DdB0cO0pCKX"],
  ["bennydayalofficial", "bennydayalofficial", true, "Benny Dayal", "My new mantra. I follow Saraswaty. Lakshmi follows. @salimmerchant", "Dc_OTRqJPwG"],
  ["dinojms", "dinojms", true, "Dino James", "❤️❤️", "Dd_j8EEpbEx"],
  ["therajakumari", "therajakumari", true, "Raja Kumari", "Thank you for sharing this. Hope this advice reaches those that need it ❤️", "Db0c6D6hXIJ"],
  ["yashrajmukhate", "yashrajmukhate", true, "Yashraj Mukhate", "Master!🙌🏽❤️", "DdwEcIcKx-v"],
  ["thekidd", "thekidd", true, "The Kidd", "Too much detail @raftaarmusic 🔥", "DeMtjxtJpmI"],
  ["manasi_parekh", "manasi_parekh", true, "Manasi Parekh", "What a lovely conversation about how a system can make art a task", "DdOilUHJUJ6"],
  ["krishnabeuraa", "krishnabeuraa", true, "Krishna Beuraa", "❤️🙌 Best of luck @hartaal.live Thank you for acknowledging my singing and mentioning it. Grateful !!", "DcYcfBXJBQV"],
  ["tumharananku", "tumharananku", true, "Nanku", "It’s a gift ❤️", "DcJGTGHJCBJ"],
  ["", "anyasamusic", true, "Anyasa", "Epic times!", "DZNE3iCpX1K"],
  ["bhargkale", "bhargkale", true, "Bharg Kale", "Oh my!!!! Thank you guys 🥺🥺🥺🥺🥺🥺🥺", "DdbeuCEpDmn"],
  ["bhargkale", "bhargkale", true, "Bharg Kale", "legend in the game!", "DcbIqTPJnkY"],
  ["musicwaala", "musicwaala", true, "Siddharth Amit Bhavsar", "So true", "DdwEcIcKx-v"],
  ["raoolworld", "raoolworld", true, "", "Great work guys - thanks for creating this page", "DdOilUHJUJ6"],
  ["badalshayrma", "badalshayrma", true, "", "I think Ghazal Lovers will get it !", "Dbk9ML1pTMR"],
  ["singer_muskaan", "singer.muskaan", true, "", "🔥", "Db3FFqGJLM-"],
  ["sohamukherji", "sohamukherji", true, "Soham Mukherji", "Complete 100% facts", "Dc8q-JgJk8S"],
  ["shaadofficial", "shaadofficial", true, "", "Thanks for creating the space @hartaal.live", "Dc_OTRqJPwG"],
  ["alansampson", "alansampson", false, "Alan Sampson", "I’m the kid 😁", "DXZWD0uCafo"],
  ["tahminaarsalan", "tahminaarsalan", true, "", "Rahman sir 🤍", "DeHQGJupcmL"],
  ["iamparitoshanand", "iamparitoshanand", true, "", "@bhargkale star 🔥", "DdbeuCEpDmn"],
  ["thespindoclive", "thespindoclive", true, "", "@ikkamusic 🐐", "DYFIzwSJw_7"],
  ["dabztories", "dabztories", true, "", "😍❤️", "DdwEcIcKx-v"],
  ["devbhatia", "devbhatia", true, "", "Top tier", "DZNE3iCpX1K"],
  ["hansikaapareek", "hansikaapareek", true, "Hansika Pareek", "❤️", "DcbIqTPJnkY"],
];

export const hartaalLikes: Row[] = [
  ["badboyshah", "Badshah", true, "", "liked 3 reels", "DcdszLDp_PD"],
  ["raftaarmusic", "Raftaar", true, "", "liked 2 reels", "DXEm13YiSzt"],
  ["nucleya", "Nucleya", true, "", "liked 2 reels", "DbBBKZuJbU8"],
  ["tulsikumar15", "Tulsi Kumar", true, "", "liked this reel", "DcgRLAlJjxy"],
  ["adityagadhviofficial", "Aditya Gadhvi", true, "", "liked 2 reels", "DdOilUHJUJ6"],
  ["ikkamusic", "Ikka", true, "", "liked this reel", "Dc8q-JgJk8S"],
  ["ramsampathofficial", "Ram Sampath", true, "", "liked this reel", "DdjSclEpRYC"],
  ["chaardiwaari", "Chaar Diwaari", true, "", "liked 2 reels", "DbInclFJ8Z6"],
  ["yashrajmukhate", "Yashraj Mukhate", true, "", "liked 5 reels", "Da0IndzKm85"],
  ["yashraj", "Yashraj", true, "", "liked this reel", "Dbk9ML1pTMR"],
  ["nikhilchinapa", "Nikhil Chinapa", true, "", "liked this reel", "DbsyFBApLzR"],
  ["loststories", "Lost Stories", true, "", "liked this reel", "DZNE3iCpX1K"],
  ["wes_nelson", "Wes Nelson", true, "", "liked this reel", "DXZWD0uCafo"],
  ["deepjandu", "Deep Jandu", true, "", "liked this reel", "DbnnUgLp2qX"],
  ["arpitbala19", "Arpit Balabantaray", true, "", "liked this reel", "Da0IndzKm85"],
  ["bhargkale", "Bharg Kale", true, "", "liked 4 reels", "DcdszLDp_PD"],
  ["tumharananku", "Nanku", true, "", "liked this reel", "DcJGTGHJCBJ"],
  ["karthikmusicm", "Karthik Sekaran", true, "", "liked this reel", "Deo1oRvpQRv"],
  ["musicwaala", "Siddharth Amit Bhavsar", true, "", "liked 3 reels", "Dc8q-JgJk8S"],
  ["priyankakhimani", "Priyanka Khimani", true, "", "liked this reel", "DctH-h6Jjbv"],
  ["neeladhikarimusic", "Neel Adhikari", true, "", "liked this reel", "DbxymjTpGv0"],
  ["phenomofficial", "Phenom", true, "", "liked 4 reels", "DXEm13YiSzt"],
  ["themaharaja", "Raj Dhesi", true, "", "liked this reel", "DbnnUgLp2qX"],
  ["sanskardotexe", "Sanskar Kalal", true, "", "liked this reel", "Da0IndzKm85"],
  ["nischaynarang", "Nischay Narang", false, "", "liked 2 reels", "Da0IndzKm85"],
  ["nidhi_narwal", "Nidhi Narwal", true, "", "liked this reel", "DcdszLDp_PD"],
  ["aestheticgaane", "Arihant Bhandari", true, "", "liked 2 reels", "DcdszLDp_PD"],
  ["sharviyadav", "Sharvi Yadav", true, "", "liked this reel", "DcdszLDp_PD"],
  ["sindhu_biswal", "Sindhu Biswal", true, "", "liked this reel", "DcdszLDp_PD"],
  ["duckyarora", "Ducky Arora", false, "", "liked 2 reels", "DcdszLDp_PD"],
  ["mitthunnnnn", "Rana", false, "", "liked 4 reels", "DcdszLDp_PD"],
  ["hithumanofficial", "Rohit Nair", false, "", "liked 2 reels", "Db5oSSUJf56"],
  ["hukeykaran", "Hukeykaran", true, "", "liked this reel", "DaaThVbptJE"],
  ["aayushmansinha", "Aayushman Sinha", true, "", "liked this reel", "Dbk9ML1pTMR"],
  ["hansikaapareek", "Hansika Pareek", true, "", "liked this reel", "DcbIqTPJnkY"],
  ["pragati_nagpal", "Pragati Nagpal", true, "", "liked this reel", "Ddl5TWNJpp7"],
  ["snappykaal", "Snappy Kaal", false, "", "liked this reel", "DYMyPIIpFO7"],
  ["rahulsathuofficial", "Rahul Sathu", true, "", "liked this reel", "DbnnUgLp2qX"],
];

export const hartaalReposts: Row[] = [
  ["yashrajmukhate", "Yashraj Mukhate", true, "", "reposted this reel", "DeMtjxtJpmI"],
  ["ramsampathofficial", "Ram Sampath", true, "", "reposted this reel", "DdjSclEpRYC"],
  ["chaardiwaari", "Chaar Diwaari", true, "", "reposted this reel", "DbInclFJ8Z6"],
  ["bhargkale", "Bharg Kale", true, "", "reposted 2 reels", "DcdszLDp_PD"],
  ["bhavyeahanand", "Bhavya Anand", true, "", "reposted this reel", "De7FJvKJGLm"],
  ["kalium_wav", "Kalium", false, "", "reposted this reel", "DbInclFJ8Z6"],
];

export const hartaalFans: Fan[] = [
  ["tulsikumar15", "Tulsi Kumar", true, "", "tulsikumar15"],
  ["nucleya", "Nucleya", true, "", "nucleya"],
  ["adityagadhviofficial", "Aditya Gadhvi", true, "", "adityagadhviofficial"],
  ["nikhilchinapa", "Nikhil Chinapa", true, "", "nikhilchinapa"],
  ["jigrra", "Jigardan Gadhavi", true, "", "jigrra"],
  ["karankanchan", "Karan Kanchan", true, "", ""],
  ["bhargkale", "Bharg Kale", true, "", "bhargkale"],
  ["musicwaala", "Siddharth Amit Bhavsar", true, "", "musicwaala"],
  ["bhavyeahanand", "Bhavya Anand", true, "", "bhavyeahanand"],
];
