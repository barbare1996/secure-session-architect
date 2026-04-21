# Secure Session Architect

> საგანმანათლებლო პროექტი ავთენტიფიკაციისა და სესიის მართვის შესასწავლად სუფთა JavaScript-ით.

![Status](https://img.shields.io/badge/status-starter%20template-blue)
![Level](https://img.shields.io/badge/level-intermediate-orange)
![Stack](https://img.shields.io/badge/stack-HTML%20%7C%20CSS%20%7C%20JS-yellow)

---

## პროექტის შესახებ

**Secure Session Architect** არის სასწავლო starter template, რომელიც სტუდენტებს ასწავლის თუ როგორ უნდა ავაგოთ მარტივი ავთენტიფიკაციის სისტემა ბრაუზერის `localStorage` და `sessionStorage` API-ების გამოყენებით — ყოველგვარი backend-ის გარეშე.

პროექტის UI უკვე აგებულია (HTML + CSS სრულად მზადაა), ხოლო JavaScript-ის ფაილი წარმოადგენს **ლოგიკის ჩონჩხს (skeleton)** — ცარიელ ფუნქციებს დეტალური კომენტარებით, სადაც სტუდენტმა თავად უნდა ჩაწეროს ლოგიკა.

### რას ისწავლი ამ პროექტზე მუშაობით

- DOM-თან მუშაობა და event handling
- `localStorage` vs `sessionStorage` — განსხვავება და გამოყენების შემთხვევები
- JSON სერიალიზაცია (`JSON.parse` / `JSON.stringify`)
- ფორმების ვალიდაცია სუფთა JavaScript-ით (Regex, conditionals)
- მოდულური კოდის სტრუქტურა
- CSS-ის BEM მეთოდოლოგია
- Semantic HTML და accessibility (ARIA ატრიბუტები)
- UI state management session-ის მდგომარეობის მიხედვით

---

## ფაილების სტრუქტურა

```
secure-session-architect/
│
├── index.html      # UI სტრუქტურა (Header, Auth, Dashboard)
├── style.css       # სტილები (CSS Variables + BEM)
├── app.js          # JS ლოგიკის ჩონჩხი (შესავსები)
└── README.md       # ეს ფაილი
```

---

## დაწყება

### წინაპირობები

გჭირდება მხოლოდ:
- ბრაუზერი (Chrome, Firefox, Edge, Safari)
- ტექსტური რედაქტორი (VS Code რეკომენდებულია)
- Live Server გაფართოება (სურვილისამებრ, მაგრამ სასურველია)

### ინსტალაცია

```bash
# 1. მოახდინე რეპოზიტორიის კლონირება
git clone https://github.com/YOUR_USERNAME/secure-session-architect.git

# 2. გადადი ფოლდერში
cd secure-session-architect

# 3. გახსენი ბრაუზერში (ან გამოიყენე Live Server)
open index.html
```

---

## დავალების აღწერა

შენი ამოცანაა **`app.js`-ში ამოიღო საჭირო DOM ელემენტები, მიაბა შესაბამისი ივენთები და შეავსო ცარიელი ფუნქციები**. ასევე, HTML ფაილში **ამოღებულია HTML5-ის ავტომატური ვალიდაციები** (`required`, `type="email"`, `type="password"` და ა.შ.), რათა შენ თავად დაწერო ვალიდაციის ლოგიკა JavaScript-ის გამოყენებით.

### სავალდებულო ნაბიჯები

#### 0. DOM ელემენტების ამოღება და Event Listeners
- ამოიღე ყველა საჭირო ელემენტი `index.html`-დან `document.getElementById` ან `document.querySelector` გამოყენებით (მაგ: ფორმები, ღილაკები, ინფუთები).
- მიაბი შესაბამისი ივენთები (Event Listeners) ფორმების გაგზავნაზე (`submit`), ღილაკებზე დაჭერაზე (`click`) და ა.შ.
- გაითვალისწინე, რომ ფორმის დარესეტებისთვის ან გაგზავნის თავიდან ასაცილებლად დაგჭირდება `event.preventDefault()`.

### სავალდებულო ფუნქციები

#### 1. checkSession()
იძახება გვერდის ჩატვირთვისას. პროგრამა იღებს გადაწყვეტილებას — Auth სექციის ჩვენება თუ Dashboard-ის.

**რა უნდა გააკეთო:**
- წაიკითხე `sessionStorage`-დან აქტიური სესია
- თუ სესია არსებობს → დამალე Auth, აჩვენე Dashboard
- Dashboard-ში ჩაწერე მომხმარებლის სახელი და email
- განაახლე header-ში სტატუსი და Logout ღილაკის ხილვადობა

#### 2. handleRegister(event)
ახალი მომხმარებლის რეგისტრაცია.

**Core Flow:**
- `event.preventDefault()`
- წაიკითხე ფორმიდან: name, email, password
- წაიღე `localStorage`-დან მომხმარებლების მასივი
- შეამოწმე ხომ არ არის უკვე ასეთი email დარეგისტრირებული
- დაამატე ახალი მომხმარებელი და შეინახე
- აჩვენე წარმატების მესიჯი

**ვალიდაცია (შენ უნდა დაამატო):**
- [ ] სახელი არ არის ცარიელი და აქვს მინიმალური სიგრძე
- [ ] Email ცარიელი არ არის და შეესაბამება სწორ ფორმატს (regex)
- [ ] პაროლს აქვს მინ. 8 სიმბოლო
- [ ] პაროლი შეიცავს: დიდ ასოს, ციფრს, სპეცსიმბოლოს
- [ ] Email-ი უკვე არ არის რეგისტრირებული
- [ ] შეცდომის შემთხვევაში აჩვენე ნათელი მესიჯი `registerMessage`-ში

#### 3. handleLogin(event)
მომხმარებლის შესვლა.

**Core Flow:**
- `event.preventDefault()`
- წაიკითხე email და password
- იპოვე მომხმარებელი, რომელსაც ორივე ემთხვევა
- თუ მოიძებნა → შეინახე `sessionStorage`-ში და გამოიძახე `checkSession()`
- თუ არა → აჩვენე შეცდომა

**ვალიდაცია (შენ უნდა დაამატო):**
- [ ] Email და password ცარიელი არ არის
- [ ] Email-ის ფორმატი სწორია
- [ ] დამუშავებული აქვს შემთხვევა, როცა მომხმარებლები საერთოდ არ არიან რეგისტრირებული
- [ ] იფიქრე უსაფრთხოებაზე: "არასწორი პაროლი" vs ზოგადი "არასწორი მონაცემები"

#### 4. logout()
სესიის დასრულება.

**რა უნდა გააკეთო:**
- წაშალე სესია `sessionStorage`-დან
- გამოიძახე `checkSession()`
- გაასუფთავე ფორმის ველები

#### 5. uiToggle(target)
გადართვა Login და Register ფორმებს შორის.

**რა უნდა გააკეთო:**
- მართე `hidden` ატრიბუტი ფორმებზე
- განაახლე `auth__tab--active` კლასი სწორ tab-ზე
- განაახლე `aria-selected` ატრიბუტი accessibility-სთვის

#### 6. togglePasswordVisibility(toggleButton)
პაროლის ჩვენების/დამალვის ფუნქცია.

**რა უნდა გააკეთო:**
- წაიკითხე `data-target` ატრიბუტი ღილაკიდან
- იპოვე შესაბამისი input
- გადართე `type` — `password` და `text` შორის
- შეცვალე ტექსტი (მაგ. Show და Hide შორის)
- განაახლე `aria-label`

---

## უსაფრთხოების მნიშვნელოვანი შენიშვნა

> **ეს პროექტი არის მხოლოდ საგანმანათლებლო მიზნებისთვის.**

რეალურ აპლიკაციაში **არასოდეს** გააკეთო შემდეგი:
- არ შეინახო პაროლები ღია ტექსტად `localStorage`-ში
- არ გამოიყენო ბრაუზერის storage სენსიტიური მონაცემებისთვის
- არ ენდო მხოლოდ client-side ვალიდაციას
- ავთენტიფიკაცია ყოველთვის უნდა ხდებოდეს backend-ზე ჰეშირებული პაროლებით

ეს პროექტი გასწავლის **სესიის მართვის კონცეფციებს** — არა პროდაქშენისთვის მზა უსაფრთხოების სისტემის აგებას.

---

## ტექნოლოგიური სტეკი

| ტექნოლოგია | გამოყენება |
|------------|------------|
| HTML5 | სემანტიკური მარკაპი |
| CSS3 | Custom Properties, Grid, Flexbox |
| Vanilla JS | ES6+ სინტაქსი |
| BEM | CSS methodology |
| Web Storage API | localStorage & sessionStorage |

---

## Submission Checklist

სანამ დავალებას ჩააბარებ, დარწმუნდი რომ:

- [ ] ყველა ექვსი ფუნქცია შევსებულია
- [ ] რეგისტრაცია მუშაობს და ინახავს მომხმარებელს
- [ ] Login წარმატებულია სწორი მონაცემებით
- [ ] Login ვერ ხერხდება არასწორი მონაცემებით
- [ ] Dashboard ჩანს მხოლოდ შესვლის შემდეგ
- [ ] Logout მუშაობს და აბრუნებს Auth გვერდზე
- [ ] გვერდის refresh-ის შემდეგ session რჩება აქტიური
- [ ] ვალიდაცია მუშაობს ორივე ფორმაში
- [ ] პაროლის toggle მუშაობს
- [ ] Tab-ებს შორის გადართვა გლუვია
- [ ] კონსოლში არ არის შეცდომები

---

## Bonus Challenges (სურვილისამებრ)

გინდა უფრო შორს წახვიდე? სცადე ეს:

- პაროლის სიძლიერის ინდიკატორი (weak / medium / strong)
- Session expiry — ავტომატური logout X წუთის შემდეგ
- Dark mode toggle header-ში
- პროფილის რედაქტირების გვერდი dashboard-ში
- ანგარიშის წაშლის ფუნქცია
- "Forgot Password" mock flow
- დარეგისტრირებული მომხმარებლების რაოდენობის ჩვენება

---

## სასარგებლო რესურსები

- [MDN: Web Storage API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Storage_API)
- [MDN: Form Validation](https://developer.mozilla.org/en-US/docs/Learn/Forms/Form_validation)
- [BEM Methodology](https://getbem.com/)
- [Regex101 — regex testing](https://regex101.com/)

---

**წარმატებები კოდინგში!**
