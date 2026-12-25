# Masar — cinema seat picker

![Masar: the screenings, the seat map and the basket](docs/desktop-front.png)

A seat picker for an invented independent film week in Cairo: choose a screening, pick up to six seats off the map, watch the ten-minute hold count down, and continue to a booking reference to pay at the door.

**Live demo:** https://sabernasser-stack.github.io/masar-seats/

**This is a self-built demo by Eng Saber**, made to show front-end and interface work. Masar is an invented film week: the films, the hall, the seat map and every price on the page were made up. No ticket is real, no seat is reserved and no payment is taken. It is not client work.

## What it demonstrates

- **Screenings with their own halls**: three screenings, each with its own hall, seat count and price tiers.
- **A seat map that reads at a glance**: taken seats marked and unclickable, free seats picked one by one up to six, with a limit message when the seventh is tried.
- **A basket that prices per row**: every seat priced by its row, with a running seat count and total.
- **A hold that behaves like a real one**: ten minutes start with the first seat, count down in the basket, and release the seats when the time runs out.
- **A checkout that ends properly**: continuing shows a booking reference and how it would be paid at the door.
- **Responsive layout**: the same flow on phone, tablet and desktop.

## How it is built

HTML5, CSS3 and vanilla JavaScript, with no build step and no libraries. The screenings, seats and prices live in one data block at the top of `app.js`, so the whole schedule can be changed without touching the interface code. All state stays in the browser and nothing is sent anywhere.

## Screenshots

| Screenings and seats | Seats picked |
| --- | --- |
| ![Front](docs/desktop-front.png) | ![Seats](docs/desktop-seats.png) |

| Booking confirmed | Full page |
| --- | --- |
| ![Confirmed](docs/desktop-confirmed.png) | ![Full page](docs/desktop-full.png) |

| Phone | Phone seats |
| --- | --- |
| ![Mobile](docs/mobile-front.png) | ![Mobile seats](docs/mobile-seats.png) |

---

Designed & built by Eng Saber — [Mostaql](https://mostaql.com/u/sabernasser) · [Fiverr](https://www.fiverr.com/saber_nasser) · [Freelancer](https://www.freelancer.com/u/sabernasser) · [LinkedIn](https://www.linkedin.com/in/saber-nasser-b3685740b)
