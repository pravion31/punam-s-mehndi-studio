//#region node_modules/.nitro/vite/services/ssr/assets/site-BX_WjRIM.js
var BRAND = "Punam Mehandi Art's";
var PHONE_DISPLAY = "7447655070";
var PHONE_TEL = "tel:7447655070";
var ADDRESS = "Kanehri Saraf, Akola, Maharashtra";
var INSTAGRAM_URL = "https://instagram.com/";
var FACEBOOK_URL = "https://facebook.com/";
var DEFAULT_WA_MESSAGE = "Hello Punam Mehandi Art's, I would like to enquire about mehndi booking.";
function waLink(message = DEFAULT_WA_MESSAGE) {
	return `https://wa.me/917447655070?text=${encodeURIComponent(message)}`;
}
var WHATSAPP_URL = waLink();
var NAV_LINKS = [
	{
		to: "/",
		label: "Home"
	},
	{
		to: "/about",
		label: "About"
	},
	{
		to: "/services",
		label: "Services"
	},
	{
		to: "/gallery",
		label: "Gallery"
	},
	{
		to: "/packages",
		label: "Packages"
	},
	{
		to: "/reviews",
		label: "Reviews"
	},
	{
		to: "/contact",
		label: "Contact"
	}
];
//#endregion
export { NAV_LINKS as a, WHATSAPP_URL as c, INSTAGRAM_URL as i, waLink as l, BRAND as n, PHONE_DISPLAY as o, FACEBOOK_URL as r, PHONE_TEL as s, ADDRESS as t };
