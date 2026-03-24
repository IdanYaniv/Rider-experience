import type { Review } from './types'

// ── Synthetic review generator ─────────────────────────────────────────────
// Produces deterministic reviews distributed across dates to hit:
//   7D  (Mar 10–16): ~65 reviews
//   30D (Feb 16–Mar 16): ~250 reviews
//   3M  (Dec 16–Mar 16): ~750 reviews

const SYNTH_TEXTS: Array<{ rating: 1|2|3|4|5; text: string; driverName?: string }> = [
  { rating: 5, text: "Driver was incredibly kind and patient — made my day.", driverName: "Marcus" },
  { rating: 5, text: "On time and professional as always.", driverName: "Linda" },
  { rating: 5, text: "Very smooth and safe ride, thank you!", driverName: "Robert" },
  { rating: 5, text: "Driver helped me with my bag and was so courteous.", driverName: "Sandra" },
  { rating: 5, text: "Arrived exactly on time. Clean bus, great driver." },
  { rating: 5, text: "Such a pleasant experience. Driver was cheerful and helpful.", driverName: "Tony" },
  { rating: 5, text: "Really appreciate the safe driving. Felt very comfortable." },
  { rating: 5, text: "Driver waited patiently while I gathered my things." },
  { rating: 5, text: "Best driver I've had. Very professional.", driverName: "Carol" },
  { rating: 5, text: "Got me to my appointment on time despite traffic.", driverName: "Dennis" },
  { rating: 5, text: "Always arrives on time and is so friendly.", driverName: "Patricia" },
  { rating: 5, text: "Made me feel very welcome. Great attitude.", driverName: "Harold" },
  { rating: 5, text: "Perfect ride. Comfortable and on schedule.", driverName: "Angela" },
  { rating: 5, text: "Driver was so helpful getting me in and out.", driverName: "Walter" },
  { rating: 5, text: "Loved the ride! Very smooth and safe driving all the way." },
  { rating: 4, text: "Good ride, only minor delay at pickup." },
  { rating: 4, text: "Driver was friendly, bus was slightly warm." },
  { rating: 4, text: "On time and safe. Would have been 5 stars but route was long." },
  { rating: 4, text: "Pleasant driver, smooth trip overall." },
  { rating: 4, text: "Good service, driver was courteous." },
  { rating: 4, text: "Reliable and polite. Minor detour but no complaints.", driverName: "Victor" },
  { rating: 4, text: "On time and helpful. Vehicle was clean." },
  { rating: 4, text: "Good service overall. Friendly driver." },
  { rating: 3, text: "Ride was okay but pickup was 10 minutes late." },
  { rating: 3, text: "Driver was fine but took a longer route than usual." },
  { rating: 3, text: "Average experience. Bus was a little cold." },
  { rating: 2, text: "Driver seemed distracted and missed my stop." },
  { rating: 2, text: "Late pickup with no notification. Frustrating." },
  { rating: 1, text: "Driver was rude when I asked about the route." },
  { rating: 1, text: "Dropped off at the wrong location. Had to walk." },
]

function generateSyntheticReviews(): Review[] {
  const results: Review[] = []
  // Dates to cover: Dec 16 2025 → Mar 9 2026 (pre-existing reviews cover Mar 9 – Mar 15)
  // We also add more in the 7D window (Mar 10–16) to reach ~65 total
  const schedule: Array<{ date: string; count: number }> = []

  // 7D window (Mar 10–16) — needs ~49 more to reach 65 (16 already in seed data)
  const week7 = ['2026-03-10','2026-03-11','2026-03-12','2026-03-13','2026-03-14','2026-03-15','2026-03-16']
  week7.forEach((d, i) => schedule.push({ date: d, count: [7,7,8,8,7,6,6][i] }))

  // Feb 16–Mar 9 (remaining 30D window, ~7/day × 22 days = 154)
  const feb16toMar9 = [
    '2026-03-09','2026-03-08','2026-03-07','2026-03-06','2026-03-05','2026-03-04','2026-03-03',
    '2026-03-02','2026-03-01','2026-02-28','2026-02-27','2026-02-26','2026-02-25','2026-02-24',
    '2026-02-23','2026-02-22','2026-02-21','2026-02-20','2026-02-19','2026-02-18','2026-02-17','2026-02-16',
  ]
  feb16toMar9.forEach(d => schedule.push({ date: d, count: 7 }))

  // Dec 16 2025–Feb 15 2026 (3M window, ~6/day × 62 days = 372)
  const start = new Date('2025-12-16')
  const end = new Date('2026-02-15')
  const d = new Date(start)
  while (d <= end) {
    schedule.push({ date: d.toISOString().slice(0, 10), count: 6 })
    d.setDate(d.getDate() + 1)
  }

  let id = 200
  for (const { date, count } of schedule) {
    for (let i = 0; i < count; i++) {
      const tmpl = SYNTH_TEXTS[(id * 7 + i * 13) % SYNTH_TEXTS.length]
      results.push({
        id: `s${id++}`,
        rating: tmpl.rating,
        date,
        riderEmail: `rider-s${id}@suffolk.via.placeholder`,
        text: tmpl.text,
        driverName: tmpl.driverName,
      })
    }
  }
  return results
}

// Realistic Suffolk County SCAT rider reviews
// Dates span the last 90 days from 2026-03-16
const seedReviews: Review[] = [
  { id: 'r01', rating: 3, date: '2026-03-15', riderEmail: 'rider-01@suffolk.via.placeholder', text: "It was an alright ride, he seemed quite rude at the end" },
  { id: 'r02', rating: 1, date: '2026-03-15', riderEmail: 'rider-02@suffolk.via.placeholder', text: "Driver very loud and opinionated. Screaming at other drivers with her window open constantly", driverName: 'Diane M.' },
  { id: 'r03', rating: 4, date: '2026-03-14', riderEmail: 'rider-03@suffolk.via.placeholder', text: "You're getting better with the seatbelts" },
  { id: 'r04', rating: 5, date: '2026-03-14', riderEmail: 'rider-04@suffolk.via.placeholder', text: "Driver was so pleasant" },
  { id: 'r05', rating: 5, date: '2026-03-14', riderEmail: 'rider-05@suffolk.via.placeholder', text: "She is wonderful!", driverName: 'Christine' },
  { id: 'r06', rating: 1, date: '2026-03-13', riderEmail: 'rider-06@suffolk.via.placeholder', text: "He dropped me off at the wrong address and it was a little bit of a walk. Not good if I was disabled and couldn't get back home." },
  { id: 'r07', rating: 5, date: '2026-03-13', riderEmail: 'rider-07@suffolk.via.placeholder', text: "Super nice, never met him before" },
  { id: 'r08', rating: 4, date: '2026-03-13', riderEmail: 'rider-08@suffolk.via.placeholder', text: "Driver got me there just in the nick of time." },
  { id: 'r09', rating: 1, date: '2026-03-12', riderEmail: 'rider-09@suffolk.via.placeholder', text: "Driver was a very hard braker. A couple of times we went flying forward.", driverName: 'Tim K.' },
  { id: 'r10', rating: 5, date: '2026-03-12', riderEmail: 'rider-10@suffolk.via.placeholder', text: "Went above and beyond his job today. I hope I have him again", driverName: 'George' },
  { id: 'r11', rating: 5, date: '2026-03-12', riderEmail: 'rider-11@suffolk.via.placeholder', text: "James is the man", driverName: 'James' },
  { id: 'r12', rating: 5, date: '2026-03-11', riderEmail: 'rider-12@suffolk.via.placeholder', text: "Super sweet!!", driverName: 'Maria' },
  { id: 'r13', rating: 1, date: '2026-03-11', riderEmail: 'rider-13@suffolk.via.placeholder', text: "He didn't stop at the right house. When I tried to tell him the house was the other one he said 'you can't walk across the street.'" },
  { id: 'r14', rating: 4, date: '2026-03-11', riderEmail: 'rider-14@suffolk.via.placeholder', text: "Good driver, a little hard on the gas." },
  { id: 'r15', rating: 5, date: '2026-03-10', riderEmail: 'rider-15@suffolk.via.placeholder', text: "The SCAT driver got me there on time to go to work. The driver was very considerate in getting me there early." },
  { id: 'r16', rating: 3, date: '2026-03-10', riderEmail: 'rider-16@suffolk.via.placeholder', text: "He was driving way too fast" },
  { id: 'r17', rating: 2, date: '2026-03-09', riderEmail: 'rider-17@suffolk.via.placeholder', text: "I could see him sitting in Coram for half an hour after I got my 15-minute warning message. He improperly secured the seatbelt for the wheelchair." },
  { id: 'r18', rating: 4, date: '2026-03-09', riderEmail: 'rider-18@suffolk.via.placeholder', text: "Very good, nice man." },
  { id: 'r19', rating: 3, date: '2026-03-08', riderEmail: 'rider-19@suffolk.via.placeholder', text: "Timothy was great but the scheduling was awful. I was late for my chair at dialysis by half an hour!", driverName: 'Timothy' },
  { id: 'r20', rating: 1, date: '2026-03-08', riderEmail: 'rider-20@suffolk.via.placeholder', text: "Driver went into ShopRite to shop. Had to wait on the curb until she was done shopping and returned to the bus." },
  { id: 'r21', rating: 5, date: '2026-03-07', riderEmail: 'rider-21@suffolk.via.placeholder', text: "She told me how to get the tickets to pay the bus driver with. She was so nice." },
  { id: 'r22', rating: 5, date: '2026-03-07', riderEmail: 'rider-22@suffolk.via.placeholder', text: "Got me to work on time" },
  { id: 'r23', rating: 1, date: '2026-03-06', riderEmail: 'rider-23@suffolk.via.placeholder', text: "The driver dropped my daughter off on the main road that intersects with our street. He would not pull into our condominium complex." },
  { id: 'r24', rating: 5, date: '2026-03-06', riderEmail: 'rider-24@suffolk.via.placeholder', text: "Awesome driver! Very conscientious and wonderful personality!" },
  { id: 'r25', rating: 5, date: '2026-03-05', riderEmail: 'rider-25@suffolk.via.placeholder', text: "Very nice driver!" },
  { id: 'r26', rating: 3, date: '2026-03-05', riderEmail: 'rider-26@suffolk.via.placeholder', text: "Pickup in wrong area" },
  { id: 'r27', rating: 4, date: '2026-03-04', riderEmail: 'rider-27@suffolk.via.placeholder', text: "Bus 1852 — front left seat is broken. If you sit and lean back it sounds like it's going to break. Otherwise no complaints." },
  { id: 'r28', rating: 1, date: '2026-03-04', riderEmail: 'rider-28@suffolk.via.placeholder', text: "Rude driver. Gave me an attitude! I have bad anxiety, he made me freak out." },
  { id: 'r29', rating: 1, date: '2026-03-03', riderEmail: 'rider-29@suffolk.via.placeholder', text: "I got to work late. The driver was all over the map trying to follow GPS." },
  { id: 'r30', rating: 1, date: '2026-03-03', riderEmail: 'rider-30@suffolk.via.placeholder', text: "Driver had the wrong address and I had to walk to another building far to find the bus at pickup" },
  { id: 'r31', rating: 5, date: '2026-03-02', riderEmail: 'rider-31@suffolk.via.placeholder', text: "Very sweet driver!" },
  { id: 'r32', rating: 5, date: '2026-03-02', riderEmail: 'rider-32@suffolk.via.placeholder', text: "He's so courteous, makes you always laugh with his jokes. A very personal and responsible person.", driverName: 'Curt' },
  { id: 'r33', rating: 2, date: '2026-03-01', riderEmail: 'rider-33@suffolk.via.placeholder', text: "The driver did not pick me up in driveway as instructed" },
  { id: 'r34', rating: 1, date: '2026-03-01', riderEmail: 'rider-34@suffolk.via.placeholder', text: "Using cell phone while driving" },
  { id: 'r35', rating: 1, date: '2026-02-28', riderEmail: 'rider-35@suffolk.via.placeholder', text: "He was driving a bit too fast for me." },
  { id: 'r36', rating: 5, date: '2026-02-28', riderEmail: 'rider-36@suffolk.via.placeholder', text: "The seatbelts worked, can hear radio without loud heater on." },
  { id: 'r37', rating: 2, date: '2026-02-27', riderEmail: 'rider-37@suffolk.via.placeholder', text: "His GPS could not find the doctor's office, building 40." },
  { id: 'r38', rating: 4, date: '2026-02-27', riderEmail: 'rider-38@suffolk.via.placeholder', text: "Driver was good but I don't think it's a safe idea to attach the walker to the emergency door." },
  { id: 'r39', rating: 5, date: '2026-02-26', riderEmail: 'rider-39@suffolk.via.placeholder', text: "George went the extra mile", driverName: 'George' },
  { id: 'r40', rating: 5, date: '2026-02-26', riderEmail: 'rider-40@suffolk.via.placeholder', text: "The OG Boss!!! Always so kind towards ALL his clients", driverName: 'Richard' },
  { id: 'r41', rating: 4, date: '2026-02-25', riderEmail: 'rider-41@suffolk.via.placeholder', text: "The bus smelled like cigarettes" },
  { id: 'r42', rating: 2, date: '2026-02-25', riderEmail: 'rider-42@suffolk.via.placeholder', text: "The driver was on a personal call the whole ride and it was bad weather. He was very polite though." },
  { id: 'r43', rating: 3, date: '2026-02-24', riderEmail: 'rider-43@suffolk.via.placeholder', text: "Too fast, short stop." },
  { id: 'r44', rating: 2, date: '2026-02-24', riderEmail: 'rider-44@suffolk.via.placeholder', text: "Once I got on the bus the driver gave me a nasty attitude about a green ticket. He hard-braked and almost missed my turn." },
  { id: 'r45', rating: 1, date: '2026-02-23', riderEmail: 'rider-45@suffolk.via.placeholder', text: "I had a pick-up window from 6:10 to 6:40 AM. The driver arrived at 5:40 AM with a passenger already on board." },
  { id: 'r46', rating: 5, date: '2026-02-23', riderEmail: 'rider-46@suffolk.via.placeholder', text: "Awesome and friendly" },
  { id: 'r47', rating: 5, date: '2026-02-20', riderEmail: 'rider-47@suffolk.via.placeholder', text: "Katie was very nice and I felt very safe and comfortable with her. Hope to have her again", driverName: 'Katie' },
  { id: 'r48', rating: 5, date: '2026-02-19', riderEmail: 'rider-48@suffolk.via.placeholder', text: "Even with the nasty weather this morning and the bus sliding all over the road, Edgar knew how to handle the bus and keep things in control", driverName: 'Edgar' },
  { id: 'r49', rating: 5, date: '2026-02-18', riderEmail: 'rider-49@suffolk.via.placeholder', text: "Excellent driving skills in snow. Really knows what he's doing. I really love Lorelle — he's an excellent driver no matter what the situation is.", driverName: 'Lorelle' },
  { id: 'r50', rating: 5, date: '2026-02-17', riderEmail: 'rider-50@suffolk.via.placeholder', text: "Donald was fantastic! He walked me from my door to the bus. He took great care of me and made sure I did not fall on the ice.", driverName: 'Donald' },
  { id: 'r51', rating: 5, date: '2026-02-15', riderEmail: 'rider-51@suffolk.via.placeholder', text: "Richard is so sweet to drive with — such a gentleman.", driverName: 'Richard' },
  { id: 'r52', rating: 5, date: '2026-02-14', riderEmail: 'rider-52@suffolk.via.placeholder', text: "Maria the driver picked me up on my location. She was extra extra helpful — she deserves more than 10 stars!", driverName: 'Maria' },
  { id: 'r53', rating: 5, date: '2026-02-13', riderEmail: 'rider-53@suffolk.via.placeholder', text: "Mike was very helpful to me today. I got on the bus not feeling well and he kept checking on me to make sure I was OK.", driverName: 'Mike' },
  { id: 'r54', rating: 5, date: '2026-02-12', riderEmail: 'rider-54@suffolk.via.placeholder', text: "Juan goes above and beyond to help me. There was ice on the ground and he got out of the bus and helped me get to the bus safely.", driverName: 'Juan' },
  { id: 'r55', rating: 1, date: '2026-02-10', riderEmail: 'rider-55@suffolk.via.placeholder', text: "Driver was rude and dismissive when I asked about my drop-off location." },
  { id: 'r56', rating: 4, date: '2026-02-09', riderEmail: 'rider-56@suffolk.via.placeholder', text: "On time and professional. Would have been 5 stars but the bus was a bit cold." },
  { id: 'r57', rating: 5, date: '2026-02-08', riderEmail: 'rider-57@suffolk.via.placeholder', text: "Jody is an awesome guy. One of your best drivers!", driverName: 'Jody' },
  { id: 'r58', rating: 3, date: '2026-02-07', riderEmail: 'rider-58@suffolk.via.placeholder', text: "Driver was fine but took a very long route today." },
  { id: 'r59', rating: 5, date: '2026-02-06', riderEmail: 'rider-59@suffolk.via.placeholder', text: "Tracy was a wonderful driver, very safe while driving", driverName: 'Tracy' },
  { id: 'r60', rating: 2, date: '2026-02-05', riderEmail: 'rider-60@suffolk.via.placeholder', text: "Late pickup by 25 minutes with no notification." },
]

export const allReviews: Review[] = [...seedReviews, ...generateSyntheticReviews()]
