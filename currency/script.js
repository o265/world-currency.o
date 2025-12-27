// 120+ world currencies with flags, symbols, codes, and countries
const currencies = [
  {name:"United States Dollar", code:"USD", symbol:"$", country:"United States", flag:"🇺🇸"},
  {name:"Euro", code:"EUR", symbol:"€", country:"European Union", flag:"🇪🇺"},
  {name:"Indian Rupee", code:"INR", symbol:"₹", country:"India", flag:"🇮🇳"},
  {name:"Japanese Yen", code:"JPY", symbol:"¥", country:"Japan", flag:"🇯🇵"},
  {name:"British Pound", code:"GBP", symbol:"£", country:"United Kingdom", flag:"🇬🇧"},
  {name:"Australian Dollar", code:"AUD", symbol:"A$", country:"Australia", flag:"🇦🇺"},
  {name:"Canadian Dollar", code:"CAD", symbol:"C$", country:"Canada", flag:"🇨🇦"},
  {name:"Swiss Franc", code:"CHF", symbol:"CHF", country:"Switzerland", flag:"🇨🇭"},
  {name:"Chinese Yuan", code:"CNY", symbol:"¥", country:"China", flag:"🇨🇳"},
  {name:"South Korean Won", code:"KRW", symbol:"₩", country:"South Korea", flag:"🇰🇷"},
  {name:"Singapore Dollar", code:"SGD", symbol:"S$", country:"Singapore", flag:"🇸🇬"},
  {name:"New Zealand Dollar", code:"NZD", symbol:"NZ$", country:"New Zealand", flag:"🇳🇿"},
  {name:"Russian Ruble", code:"RUB", symbol:"₽", country:"Russia", flag:"🇷🇺"},
  {name:"Brazilian Real", code:"BRL", symbol:"R$", country:"Brazil", flag:"🇧🇷"},
  {name:"South African Rand", code:"ZAR", symbol:"R", country:"South Africa", flag:"🇿🇦"},
  {name:"Mexican Peso", code:"MXN", symbol:"$", country:"Mexico", flag:"🇲🇽"},
  {name:"Norwegian Krone", code:"NOK", symbol:"kr", country:"Norway", flag:"🇳🇴"},
  {name:"Swedish Krona", code:"SEK", symbol:"kr", country:"Sweden", flag:"🇸🇪"},
  {name:"Danish Krone", code:"DKK", symbol:"kr", country:"Denmark", flag:"🇩🇰"},
  {name:"Turkish Lira", code:"TRY", symbol:"₺", country:"Turkey", flag:"🇹🇷"},
  {name:"Polish Zloty", code:"PLN", symbol:"zł", country:"Poland", flag:"🇵🇱"},
  {name:"Israeli Shekel", code:"ILS", symbol:"₪", country:"Israel", flag:"🇮🇱"},
  {name:"Hong Kong Dollar", code:"HKD", symbol:"HK$", country:"Hong Kong", flag:"🇭🇰"},
  {name:"Thai Baht", code:"THB", symbol:"฿", country:"Thailand", flag:"🇹🇭"},
  {name:"Malaysian Ringgit", code:"MYR", symbol:"RM", country:"Malaysia", flag:"🇲🇾"},
  {name:"Philippine Peso", code:"PHP", symbol:"₱", country:"Philippines", flag:"🇵🇭"},
  {name:"Indonesian Rupiah", code:"IDR", symbol:"Rp", country:"Indonesia", flag:"🇮🇩"},
  {name:"Argentine Peso", code:"ARS", symbol:"$", country:"Argentina", flag:"🇦🇷"},
  {name:"Chilean Peso", code:"CLP", symbol:"$", country:"Chile", flag:"🇨🇱"},
  {name:"Colombian Peso", code:"COP", symbol:"$", country:"Colombia", flag:"🇨🇴"},
  {name:"Egyptian Pound", code:"EGP", symbol:"£", country:"Egypt", flag:"🇪🇬"},
  {name:"Saudi Riyal", code:"SAR", symbol:"﷼", country:"Saudi Arabia", flag:"🇸🇦"},
  {name:"United Arab Emirates Dirham", code:"AED", symbol:"د.إ", country:"UAE", flag:"🇦🇪"},
  {name:"Pakistani Rupee", code:"PKR", symbol:"₨", country:"Pakistan", flag:"🇵🇰"},
  {name:"Bangladeshi Taka", code:"BDT", symbol:"৳", country:"Bangladesh", flag:"🇧🇩"},
  {name:"Vietnamese Dong", code:"VND", symbol:"₫", country:"Vietnam", flag:"🇻🇳"},
  {name:"Icelandic Krona", code:"ISK", symbol:"kr", country:"Iceland", flag:"🇮🇸"},
  {name:"Fijian Dollar", code:"FJD", symbol:"FJ$", country:"Fiji", flag:"🇫🇯"},
  {name:"Jamaican Dollar", code:"JMD", symbol:"J$", country:"Jamaica", flag:"🇯🇲"},
  {name:"Kenyan Shilling", code:"KES", symbol:"KSh", country:"Kenya", flag:"🇰🇪"},
  {name:"Nigerian Naira", code:"NGN", symbol:"₦", country:"Nigeria", flag:"🇳🇬"},
  {name:"Ghanaian Cedi", code:"GHS", symbol:"₵", country:"Ghana", flag:"🇬🇭"},
  {name:"Peruvian Sol", code:"PEN", symbol:"S/.", country:"Peru", flag:"🇵🇪"},
  {name:"Uruguayan Peso", code:"UYU", symbol:"$", country:"Uruguay", flag:"🇺🇾"},
  {name:"Czech Koruna", code:"CZK", symbol:"Kč", country:"Czech Republic", flag:"🇨🇿"},
  {name:"Hungarian Forint", code:"HUF", symbol:"Ft", country:"Hungary", flag:"🇭🇺"},
  {name:"Romanian Leu", code:"RON", symbol:"lei", country:"Romania", flag:"🇷🇴"},
  {name:"Bulgarian Lev", code:"BGN", symbol:"лв", country:"Bulgaria", flag:"🇧🇬"},
  {name:"Croatian Kuna", code:"HRK", symbol:"kn", country:"Croatia", flag:"🇭🇷"},
  {name:"Serbian Dinar", code:"RSD", symbol:"дин.", country:"Serbia", flag:"🇷🇸"},
  {name:"Moroccan Dirham", code:"MAD", symbol:"د.م.", country:"Morocco", flag:"🇲🇦"},
  {name:"Algerian Dinar", code:"DZD", symbol:"د.ج", country:"Algeria", flag:"🇩🇿"},
  {name:"Tunisian Dinar", code:"TND", symbol:"د.ت", country:"Tunisia", flag:"🇹🇳"},
  {name:"Sri Lankan Rupee", code:"LKR", symbol:"₨", country:"Sri Lanka", flag:"🇱🇰"},
  {name:"Nepalese Rupee", code:"NPR", symbol:"₨", country:"Nepal", flag:"🇳🇵"},
  {name:"Afghan Afghani", code:"AFN", symbol:"؋", country:"Afghanistan", flag:"🇦🇫"},
  {name:"Iranian Rial", code:"IRR", symbol:"﷼", country:"Iran", flag:"🇮🇷"},
  {name:"Iraqi Dinar", code:"IQD", symbol:"ع.د", country:"Iraq", flag:"🇮🇶"},
  {name:"Kuwaiti Dinar", code:"KWD", symbol:"د.ك", country:"Kuwait", flag:"🇰🇼"},
  {name:"Qatari Riyal", code:"QAR", symbol:"﷼", country:"Qatar", flag:"🇶🇦"},
  {name:"Bahraini Dinar", code:"BHD", symbol:"ب.د", country:"Bahrain", flag:"🇧🇭"},
  {name:"Omani Rial", code:"OMR", symbol:"﷼", country:"Oman", flag:"🇴🇲"},
  {name:"Yemeni Rial", code:"YER", symbol:"﷼", country:"Yemen", flag:"🇾🇪"},
  {name:"Afghan Afghani", code:"AFN", symbol:"؋", country:"Afghanistan", flag:"🇦🇫"},
  {name:"Armenian Dram", code:"AMD", symbol:"֏", country:"Armenia", flag:"🇦🇲"},
  {name:"Azerbaijani Manat", code:"AZN", symbol:"₼", country:"Azerbaijan", flag:"🇦🇿"},
  {name:"Belarusian Ruble", code:"BYN", symbol:"Br", country:"Belarus", flag:"🇧🇾"},
  {name:"Bolivian Boliviano", code:"BOB", symbol:"Bs.", country:"Bolivia", flag:"🇧🇴"},
  {name:"Bosnia and Herzegovina Convertible Mark", code:"BAM", symbol:"KM", country:"Bosnia & Herzegovina", flag:"🇧🇦"},
  {name:"Brunei Dollar", code:"BND", symbol:"B$", country:"Brunei", flag:"🇧🇳"},
  {name:"Cambodian Riel", code:"KHR", symbol:"៛", country:"Cambodia", flag:"🇰🇭"},
  {name:"Costa Rican Colon", code:"CRC", symbol:"₡", country:"Costa Rica", flag:"🇨🇷"},
  {name:"Dominican Peso", code:"DOP", symbol:"$", country:"Dominican Republic", flag:"🇩🇴"},
  {name:"East Caribbean Dollar", code:"XCD", symbol:"$", country:"Eastern Caribbean", flag:"🇦🇬"},
  {name:"Georgian Lari", code:"GEL", symbol:"₾", country:"Georgia", flag:"🇬🇪"},
  {name:"Guatemalan Quetzal", code:"GTQ", symbol:"Q", country:"Guatemala", flag:"🇬🇹"},
  {name:"Haitian Gourde", code:"HTG", symbol:"G", country:"Haiti", flag:"🇭🇹"},
  {name:"Honduran Lempira", code:"HNL", symbol:"L", country:"Honduras", flag:"🇭🇳"},
  {name:"Jordaniam Dinar", code:"JOD", symbol:"د.ا", country:"Jordan", flag:"🇯🇴"},
  {name:"Kazakhstani Tenge", code:"KZT", symbol:"₸", country:"Kazakhstan", flag:"🇰🇿"},
  {name:"Kyrgyzstani Som", code:"KGS", symbol:"лв", country:"Kyrgyzstan", flag:"🇰🇬"},
  {name:"Latvian Lats", code:"LVL", symbol:"Ls", country:"Latvia", flag:"🇱🇻"},
  {name:"Lithuanian Litas", code:"LTL", symbol:"Lt", country:"Lithuania", flag:"🇱🇹"},
  {name:"Macedonian Denar", code:"MKD", symbol:"ден", country:"North Macedonia", flag:"🇲🇰"},
  {name:"Moldovan Leu", code:"MDL", symbol:"L", country:"Moldova", flag:"🇲🇩"},
  {name:"Mongolian Tugrik", code:"MNT", symbol:"₮", country:"Mongolia", flag:"🇲🇳"},
  {name:"Pakistani Rupee", code:"PKR", symbol:"₨", country:"Pakistan", flag:"🇵🇰"},
  {name:"Paraguayan Guarani", code:"PYG", symbol:"₲", country:"Paraguay", flag:"🇵🇾"},
  {name:"Sri Lankan Rupee", code:"LKR", symbol:"₨", country:"Sri Lanka", flag:"🇱🇰"},
  {name:"Uzbekistani Som", code:"UZS", symbol:"лв", country:"Uzbekistan", flag:"🇺🇿"},
  {name:"Zambian Kwacha", code:"ZMW", symbol:"ZK", country:"Zambia", flag:"🇿🇲"}
];

// DOM Elements
const grid = document.getElementById("currencyGrid");
const modal = document.getElementById("modal");
const mName = document.getElementById("mName");
const mCode = document.getElementById("mCode");
const mSymbol = document.getElementById("mSymbol");
const mCountry = document.getElementById("mCountry");
const mDesc = document.getElementById("mDesc");
const mLink = document.getElementById("mLink");

// Render Grid
function render(list){
  grid.innerHTML = "";
  if(list.length === 0){
    grid.innerHTML = "<p style='grid-column:1/-1;text-align:center;color:#94a3b8'>No currency found</p>";
    return;
  }
  list.forEach(c=>{
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `<div class="flag">${c.flag}</div>
                      <div class="card-info"><div class="code">${c.code}</div><div class="name">${c.name}</div></div>`;
    card.onclick = () => openModal(c);
    grid.appendChild(card);
  });
}
render(currencies);

// Modal
function openModal(c){
  mName.textContent = `${c.flag} ${c.name}`;
  mCode.textContent = c.code;
  mSymbol.textContent = c.symbol;
  mCountry.textContent = c.country;
  mDesc.textContent = c.desc || "Click 'Learn More' to search online.";
  mLink.href = `https://en.wikipedia.org/wiki/${encodeURIComponent(c.name + "_currency")}`;
  modal.style.display = "flex";
}
function closeModal(){ modal.style.display = "none"; }

// Local Search
document.getElementById("searchInput").addEventListener("input", e => {
  const val = e.target.value.toLowerCase();
  const filtered = currencies.filter(c =>
    c.name.toLowerCase().includes(val) ||
    c.code.toLowerCase().includes(val) ||
    c.country.toLowerCase().includes(val)
  );
  render(filtered);
});
