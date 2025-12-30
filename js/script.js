// Button
let addbtn = document.getElementById("addcontactbtn");
let cancelbtn = document.getElementById("cancelModalBtn");
let showmodel = document.getElementById("contactModel");
let closemodel = document.getElementById("closeModalBtn");
let favorite = document.querySelector(`[title="Favorite"]`);
let emergency = document.querySelector(`[title="Emergency"]`);
let textemergency = document.querySelector(".Emergency");
let divemergency = document.querySelector(".divemergency");
let divfavorite = document.querySelector(".divfavorite");
// input
let nameinput = document.getElementById("contactName");
let phoneinput = document.getElementById("contactPhone");
let emailinput = document.getElementById("contactEmail");
let addressinput = document.getElementById("contactAddress");
let contactinput = document.getElementById("contactGroup");
let noteinput = document.getElementById("contactNotes");
let checkfavoriteinput = document.getElementById("contactFavorite");
let checkemergencyinput = document.getElementById("contactEmergency");
let imageinput = document.querySelector(".img");
let search = document.getElementById("searchInput");
let countfav = document.querySelector(".countfav");
let countemer = document.querySelector(".countemer");
let countTotel = document.querySelector(".count ");
let add = document.querySelector(".add ");
let update = document.querySelector(".update");

// valid
let NameError = document.getElementById("contactNameError");
let PhoneError = document.getElementById("contactPhoneError");
let EmailError = document.getElementById("contactEmailError");

// array of card
let cardList = [];
let favList = [];
let emergencyList = [];
let counttotel = 0;
let countfavorite = 0;
let countemergency = 0;
let indexupdate =0;

// Local Storage
function saveData(cardList) {
  localStorage.setItem("card", JSON.stringify(cardList));
}
if (localStorage.getItem("card")) {
  cardList = JSON.parse(localStorage.getItem("card"));
  FavoriteList();
  EmergencyList();
  display();
  displayFav();
  displayEme();
  updateCounters();
}

// addprodect
function addproduct() {
  if (validationName() && validationPhone() && validemail()) {
    let product = {
      name: nameinput.value,
      phone: phoneinput.value,
      email: emailinput.value,
      address: addressinput.value,
      contact: contactinput.options[contactinput.selectedIndex].text,
      description: noteinput.value,
      checkfavorite: checkfavoriteinput.checked,
      checkemergency: checkemergencyinput.checked,
    };

    cardList.push(product);
    saveData(cardList);
    FavoriteList();
    EmergencyList();
    display();
    displayFav();
    displayEme();
    updateCounters();

    clear();
    showmodel.classList.toggle("hidden");
  } else {
    alert("Please enter valid product details!");
  }
}

// Display Data
function display() {
  let searchTerm = search.value.toLowerCase();
  let contactsgrid = document.getElementById("contacts-grid");

  contactsgrid.innerHTML = "";

  for (let i = 0; i < cardList.length; i++) {
    if (cardList[i].name.toLowerCase().includes(searchTerm)) {
      let card = el(
        "div",
        "group col-12 col-sm-6 col-lg-6 bg-white rounded-4 p-0 border--1 border-gray-100 shadow-sm hover:shadow-lg hover:border-gray-200 duration-200 overflow-hidden h-100 d-flex flex-column"
      );
      card.style.width = "424px";

      /* Header */
      let header = el("div", "p-3 pb-3 flex-1");
      let headerRow = el("div", "d-flex align-items-start gap-3.5");

      let avatarWrapper = el("div", "position-relative flex-shrink-0");
      let avatar = el(
        "div",
        "w-14 h-14 text-lg rounded-xl bg-linear-to-br from-rose-500 to-pink-600 d-flex align-items-center justify-content-center text-white fw-semibold shadow-sm",
        getInitials(cardList[i].name)
      );
      let divemergency = el(
        "div",
        "hidden divemergency position-absolute -bottom-0.5 -right-0.5 w-5 h-5 bg-rose-500 rounded-4 align-items-center justify-content-center ring-2 ring-white"
      );
      let emergencyicon = el("i", "text-white text-8px");

      emergencyicon.append(
        svgIcon({
          viewBox: "0 0 512 512",
          prefix: "fas",
          icon: "heart-pulse",
          className: "svg-inline--fa fa-heart-pulse",
          path: "M228.3 469.1L47.6 300.4c-4.2-3.9-8.2-8.1-11.9-12.4h87c22.6 0 43-13.6 51.7-34.5l10.5-25.2 49.3 109.5c3.8 8.5 12.1 14 21.4 14.1s17.8-5 22-13.3L320 253.7l1.7 3.4c9.5 19 28.9 31 50.1 31H476.3c-3.7 4.3-7.7 8.5-11.9 12.4L283.7 469.1c-7.5 7-17.4 10.9-27.7 10.9s-20.2-3.9-27.7-10.9zM503.7 240h-132c-3 0-5.8-1.7-7.2-4.4l-23.2-46.3c-4.1-8.1-12.4-13.3-21.5-13.3s-17.4 5.1-21.5 13.3l-41.4 82.8L205.9 158.2c-3.9-8.7-12.7-14.3-22.2-14.1s-18.1 5.9-21.8 14.8l-31.8 76.3c-1.2 3-4.2 4.9-7.4 4.9H16c-2.6 0-5 .4-7.3 1.1C3 225.2 0 208.2 0 190.9v-5.8c0-69.9 50.5-129.5 119.4-141C165 36.5 211.4 51.4 244 84l12 12 12-12c32.6-32.6 79-47.5 124.6-39.9C461.5 55.6 512 115.2 512 185.1v5.8c0 16.9-2.8 33.5-8.3 49.1z",
        })
      );
      let divfavorite = el(
        "div",
        "position-absolute -top-0.5 -right-0.5 w-5 h-5 bg-amber-400 rounded-4 divfavorite hidden align-items-center justify-content-center ring-2 ring-white"
      );
      let favoriteicon = el("i", "text-white text-8px");

      favoriteicon.append(
        svgIcon({
          viewBox: "0 0 512 512",
          prefix: "fas",
          icon: "fa-star",
          className: "svg-inline--fa fa-star",
          path: "M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z",
        })
      );
      divfavorite.append(favoriteicon);
      avatarWrapper.append(divfavorite);
      divemergency.append(emergencyicon);
      avatarWrapper.append(divemergency);
      avatarWrapper.append(avatar);

      let info = el("div", "flex-1 min-w-0 pt-1");
      info.append(
        el(
          "h3",
          "m-0 fw-semibold text-gray-900 text-base truncate",
          cardList[i].name
        )
      );
      let diviconephone = el("div", "d-flex align-items-center gap-2 mt-1");
      let diviconephone2 = el(
        "div",
        "w-6 h-6 rounded-md bg-blue-100 d-flex align-items-center justify-content-center flex-shrink-0"
      );
      let iocnphone = el("i", "text-blue-600 text-9px");
      iocnphone.append(
        svgIcon({
          viewBox: "0 0 512 512",
          prefix: "fas",
          icon: "phone",
          className: "svg-inline--fa fa-phone",
          path: "M164.9 24.6c-7.7-18.6-28-28.5-47.4-23.2l-88 24C12.1 30.2 0 46 0 64C0 311.4 200.6 512 448 512c18 0 33.8-12.1 38.6-29.5l24-88c5.3-19.4-4.6-39.7-23.2-47.4l-96-40c-16.3-6.8-35.2-2.1-46.3 11.6L304.7 368C234.3 334.7 177.3 277.7 144 207.3L193.3 167c13.7-11.2 18.4-30 11.6-46.3l-40-96z",
        })
      );
      diviconephone2.append(iocnphone);
      diviconephone.append(diviconephone2);
      info.append(diviconephone);

      diviconephone.append(
        el("span", "text-gray-500 text-sm truncate", cardList[i].phone)
      );

      headerRow.append(avatarWrapper, info);
      header.append(headerRow);

      /* Details */
      let details = el("div", "mt-3");
      let email = el("div", "d-flex align-items-center gap-2.5 mb-2");
      let emailicon = el(
        "div",
        "w-7 h-7 rounded-3 bg-violet-100 d-flex align-items-center justify-content-center flex-shrink-0"
      );
      let emailicon2 = el("i", "text-violet-600 text-10px");
      emailicon2.append(
        svgIcon({
          viewBox: "0 0 512 512",
          prefix: "fas",
          icon: "envelope",
          className: "svg-inline--fa fa-envelope",
          path: "M48 64C21.5 64 0 85.5 0 112c0 15.1 7.1 29.3 19.2 38.4L236.8 313.6c11.4 8.5 27 8.5 38.4 0L492.8 150.4c12.1-9.1 19.2-23.3 19.2-38.4c0-26.5-21.5-48-48-48H48zM0 176V384c0 35.3 28.7 64 64 64H448c35.3 0 64-28.7 64-64V176L294.4 339.2c-22.8 17.1-54 17.1-76.8 0L0 176z",
        })
      );
      emailicon.append(emailicon2);
      email.append(emailicon);
      email.append(
        el("span", "text-gray-600 text-sm d-block", cardList[i].email)
      );
      let address = el("div", "d-flex align-items-center gap-2.5");
      let addressicon = el(
        "div",
        "w-7 h-7 rounded-3 bg-emerald-100 d-flex align-items-center justify-content-center flex-shrink-0"
      );
      let addressicon2 = el("i", "text-emerald-600 text-10px");
      addressicon2.append(
        svgIcon({
          viewBox: "0 0 512 512",
          prefix: "fas",
          icon: "location-dot",
          className: "svg-inline--fa fa-location-dot",
          path: "M215.7 499.2C267 435 384 279.4 384 192C384 86 298 0 192 0S0 86 0 192c0 87.4 117 243 168.3 307.2c12.3 15.3 35.1 15.3 47.4 0zM192 128a64 64 0 1 1 0 128 64 64 0 1 1 0-128z",
        })
      );
      address.append(addressicon);
      addressicon.append(addressicon2);
      address.append(
        el("span", "text-gray-600 text-sm d-block", cardList[i].address)
      );
      details.append(email, address);
      /* Details2 */
      let details2 = el("div", "d-flex flex-wrap gap-1.5 mt-3");
      details2.append(
        el(
          "span",
          "d-inline-flex align-items-center px-2 py-1 bg-purple-100 text-purple-700 text-11px fw-medium rounded-md capitalize",
          `${cardList[i].contact}`
        )
      );
      let Emergencyheader = el(
        "span",
        "Emergency hidden align-items-center gap-1 px-2 py-1 bg-rose-50 text-rose-600 text-11px fw-medium rounded-md"
      );
      let Emergencyi = el("i", "text-10px");
      Emergencyi.append(
        svgIcon({
          viewBox: "0 0 512 512",
          prefix: "fas",
          icon: "heart-pulse",
          className: "svg-inline--fa fa-heart-pulse",
          path: "M228.3 469.1L47.6 300.4c-4.2-3.9-8.2-8.1-11.9-12.4h87c22.6 0 43-13.6 51.7-34.5l10.5-25.2 49.3 109.5c3.8 8.5 12.1 14 21.4 14.1s17.8-5 22-13.3L320 253.7l1.7 3.4c9.5 19 28.9 31 50.1 31H476.3c-3.7 4.3-7.7 8.5-11.9 12.4L283.7 469.1c-7.5 7-17.4 10.9-27.7 10.9s-20.2-3.9-27.7-10.9zM503.7 240h-132c-3 0-5.8-1.7-7.2-4.4l-23.2-46.3c-4.1-8.1-12.4-13.3-21.5-13.3s-17.4 5.1-21.5 13.3l-41.4 82.8L205.9 158.2c-3.9-8.7-12.7-14.3-22.2-14.1s-18.1 5.9-21.8 14.8l-31.8 76.3c-1.2 3-4.2 4.9-7.4 4.9H16c-2.6 0-5 .4-7.3 1.1C3 225.2 0 208.2 0 190.9v-5.8c0-69.9 50.5-129.5 119.4-141C165 36.5 211.4 51.4 244 84l12 12 12-12c32.6-32.6 79-47.5 124.6-39.9C461.5 55.6 512 115.2 512 185.1v5.8c0 16.9-2.8 33.5-8.3 49.1z",
        })
      );
      Emergencyheader.append(Emergencyi, "Emergency");
      details2.append(Emergencyheader);
      header.append(details, details2);

      /* Footer */
      let footer = el(
        "div",
        "border-t-1 border-gray-100 bg-gray-50/80 px-4 py-2.5 d-flex align-items-center justify-content-between mt-auto"
      );
      /* left-Footer */
      let leftActions = el("div", "d-flex align-items-center gap-1.5");
      let callBtn = el(
        "a",
        "w-9 h-9 bg-emerald-50 text-emerald-600 rounded-3 hover:bg-emerald-100 d-flex align-items-center justify-content-center"
      );
      callBtn.href = `tel:${cardList[i].phone}`;
      let callBtni = el("i", "text-sm");
      callBtni.append(
        svgIcon({
          viewBox: "0 0 512 512",
          prefix: "fas",
          icon: "phone",
          className: "svg-inline--fa fa-phone",
          path: "M164.9 24.6c-7.7-18.6-28-28.5-47.4-23.2l-88 24C12.1 30.2 0 46 0 64C0 311.4 200.6 512 448 512c18 0 33.8-12.1 38.6-29.5l24-88c5.3-19.4-4.6-39.7-23.2-47.4l-96-40c-16.3-6.8-35.2-2.1-46.3 11.6L304.7 368C234.3 334.7 177.3 277.7 144 207.3L193.3 167c13.7-11.2 18.4-30 11.6-46.3l-40-96z",
        })
      );
      callBtn.append(callBtni);

      let callBtn2 = el(
        "button",
        "w-9 h-9 rounded-3 d-flex align-items-center justify-content-center text-violet-600 bg-violet-50 hover:bg-violet-100 hover:text-amber-400 border-0"
      );
      callBtn2.onclick = () => emailContact(cardList[i].email);
      let callBtni2 = el("i", "text-sm");
      callBtni2.append(
        svgIcon({
          viewBox: "0 0 512 512",
          prefix: "fas",
          icon: "envelope",
          className: "svg-inline--fa fa-envelope",
          path: "M48 64C21.5 64 0 85.5 0 112c0 15.1 7.1 29.3 19.2 38.4L236.8 313.6c11.4 8.5 27 8.5 38.4 0L492.8 150.4c12.1-9.1 19.2-23.3 19.2-38.4c0-26.5-21.5-48-48-48H48zM0 176V384c0 35.3 28.7 64 64 64H448c35.3 0 64-28.7 64-64V176L294.4 339.2c-22.8 17.1-54 17.1-76.8 0L0 176z",
        })
      );
      callBtn2.append(callBtni2);
      leftActions.append(callBtn, callBtn2);

      /* -------------rightActhions------------------- */
      let rightActhions = el("div", "d-flex align-items-center gap-1.5");
      /*-----button1--------*/
      let rightcallBtn1 = el(
        "button",
        "text-gray-400 bg-gray-50 hover:bg-gray-100 hover:text-amber-400 w-9 h-9 rounded-3 d-flex align-items-center border-0 justify-content-center"
      );
      rightcallBtn1.setAttribute("title", "Favorite");
      rightcallBtn1.onclick = () =>
        toggleFavorite(rightcallBtn1, divfavorite, i);
      let rightcallBtn1i = el("i");
      rightcallBtn1i.append(
        svgIcon({
          viewBox: "0 0 512 512",
          prefix: "fas",
          icon: "star",
          className: "svg-inline--fa fa-star",
          path: "M287.9 0c9.2 0 17.6 5.2 21.6 13.5l68.6 141.3 153.2 22.6c9 1.3 16.5 7.6 19.3 16.3s.5 18.1-5.9 24.5L433.6 328.4l26.2 155.6c1.5 9-2.2 18.1-9.6 23.5s-17.3 6-25.3 1.7l-137-73.2L151 509.1c-8.1 4.3-17.9 3.7-25.3-1.7s-11.2-14.5-9.7-23.5l26.2-155.6L31.1 218.2c-6.5-6.4-8.7-15.9-5.9-24.5s10.3-14.9 19.3-16.3l153.2-22.6L266.3 13.5C270.4 5.2 278.7 0 287.9 0zm0 79L235.4 187.2c-3.5 7.1-10.2 12.1-18.1 13.3L99 217.9 184.9 303c5.5 5.5 8.1 13.3 6.8 21L171.4 443.7l105.2-56.2c7.1-3.8 15.6-3.8 22.6 0l105.2 56.2L384.2 324.1c-1.3-7.7 1.2-15.5 6.8-21l85.9-85.1L358.6 200.5c-7.8-1.2-14.6-6.1-18.1-13.3L287.9 79z",
        })
      );
      rightcallBtn1.append(rightcallBtn1i);
      /*-----button2--------*/
      let rightcallBtn2 = el(
        "button",
        "text-gray-400 bg-gray-50 hover:bg-gray-100 hover:text-rose-500 w-9 h-9 rounded-3 d-flex align-items-center border-0 justify-content-center"
      );
      rightcallBtn2.setAttribute("title", "Emergency");
      rightcallBtn2.onclick = () =>
        toggleEmergency(rightcallBtn2, Emergencyheader, divemergency, i);
      let rightcallBtn2i = el("i");
      rightcallBtn2i.append(
        svgIcon({
          viewBox: "0 0 512 512",
          prefix: "fas",
          icon: "heart",
          className: "svg-inline--fa fa-heart",
          path: "M225.8 468.2l-2.5-2.3L48.1 303.2C17.4 274.7 0 234.7 0 192.8v-3.3c0-70.4 50-130.8 119.2-144C158.6 37.9 198.9 47 231 69.6c9 6.4 17.4 13.8 25 22.3c4.2-4.8 8.7-9.2 13.5-13.3c3.7-3.2 7.5-6.2 11.5-9c0 0 0 0 0 0C313.1 47 353.4 37.9 392.8 45.4C462 58.6 512 119.1 512 189.5v3.3c0 41.9-17.4 81.9-48.1 110.4L288.7 465.9l-2.5 2.3c-8.2 7.6-19 11.9-30.2 11.9s-22-4.2-30.2-11.9zM239.1 145c-.4-.3-.7-.7-1-1.1l-17.8-20c0 0-.1-.1-.1-.1c0 0 0 0 0 0c-23.1-25.9-58-37.7-92-31.2C81.6 101.5 48 142.1 48 189.5v3.3c0 28.5 11.9 55.8 32.8 75.2L256 430.7 431.2 268c20.9-19.4 32.8-46.7 32.8-75.2v-3.3c0-47.3-33.6-88-80.1-96.9c-34-6.5-69 5.4-92 31.2c0 0 0 0-.1 .1s0 0-.1 .1l-17.8 20c-.3 .4-.7 .7-1 1.1c-4.5 4.5-10.6 7-16.9 7s-12.4-2.5-16.9-7z",
        })
      );
      rightcallBtn2.append(rightcallBtn2i);
      /*-----button3--------*/
      let rightcallBtn3 = el(
        "button",
        "bg-gray-50 text-gray-500 hover:bg-indigo-50 hover:text-indigo-600 w-9 h-9 rounded-3 d-flex align-items-center border-0 justify-content-center"
      );
      rightcallBtn3.setAttribute("title", "Edit");
      rightcallBtn3.addEventListener("click",function(){
        Edit(i);
        add.classList.add("hidden");
        update.classList.remove("hidden");
      });
      let rightcallBtn3i = el("i", "text-sm");
      rightcallBtn3i.append(
        svgIcon({
          viewBox: "0 0 512 512",
          prefix: "fas",
          icon: "pen",
          className: "svg-inline--fa fa-pen",
          path: "M362.7 19.3L314.3 67.7 444.3 197.7l48.4-48.4c25-25 25-65.5 0-90.5L453.3 19.3c-25-25-65.5-25-90.5 0zm-71 71L58.6 323.5c-10.4 10.4-18 23.3-22.2 37.4L1 481.2C-1.5 489.7 .8 498.8 7 505s15.3 8.5 23.7 6.1l120.3-35.4c14.1-4.2 27-11.8 37.4-22.2L421.7 220.3 291.7 90.3z",
        })
      );
      rightcallBtn3.append(rightcallBtn3i);
      /*-----button4--------*/
      let rightcallBtn4 = el(
        "button",
        "bg-gray-50 text-gray-500 hover:bg-rose-50 hover:text-rose-600 w-9 h-9 rounded-3 d-flex align-items-center border-0 justify-content-center"
      );
      rightcallBtn4.setAttribute("title", "Delete");
      rightcallBtn4.setAttribute("onclick", `Delete(${i})`);
      let rightcallBtn4i = el("i", "text-sm");
      rightcallBtn4i.append(
        svgIcon({
          viewBox: "0 0 512 512",
          prefix: "fas",
          icon: "trash",
          className: "svg-inline--fa fa-trash",
          path: "M135.2 17.7L128 32H32C14.3 32 0 46.3 0 64S14.3 96 32 96H416c17.7 0 32-14.3 32-32s-14.3-32-32-32H320l-7.2-14.3C307.4 6.8 296.3 0 284.2 0H163.8c-12.1 0-23.2 6.8-28.6 17.7zM416 128H32L53.2 467c1.6 25.3 22.6 45 47.9 45H346.9c25.3 0 46.3-19.7 47.9-45L416 128z",
        })
      );
      rightcallBtn4.append(rightcallBtn4i);

      rightActhions.append(
        rightcallBtn1,
        rightcallBtn2,
        rightcallBtn3,
        rightcallBtn4
      );

      footer.append(leftActions, rightActhions);
      card.append(header, footer);
      contactsgrid.append(card);

      if (cardList[i].checkfavorite) {
        rightcallBtn1.classList.add("is-favoret");
        divfavorite.classList.remove("hidden");
        divfavorite.classList.add("d-flex");
        rightcallBtn1.classList.remove("text-gray-400", "bg-gray-50");
        rightcallBtn1.classList.add("text-amber-400", "bg-amber-50");
        rightcallBtn1.innerHTML =
          '<i class="text-amber-400" data-fa-i2svg=""><svg class="svg-inline--fa fa-star" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="star" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512" data-fa-i2svg=""><path fill="currentColor" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"></path></svg></i>';
      }
      if (cardList[i].checkemergency) {
        rightcallBtn2.classList.add("is-emergency");
        Emergencyheader.classList.remove("hidden");
        Emergencyheader.classList.add("d-inline-flex");

        divemergency.classList.remove("hidden");
        divemergency.classList.add("d-flex");
        rightcallBtn2.classList.remove("text-gray-400", "bg-gray-50");
        rightcallBtn2.classList.add("text-rose-500", "bg-rose-50");
        rightcallBtn2.innerHTML = `<i class="text-rose-500" data-fa-i2svg=""><svg class="svg-inline--fa fa-heart-pulse" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="heart-pulse" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" data-fa-i2svg=""><path fill="currentColor" d="M228.3 469.1L47.6 300.4c-4.2-3.9-8.2-8.1-11.9-12.4h87c22.6 0 43-13.6 51.7-34.5l10.5-25.2 49.3 109.5c3.8 8.5 12.1 14 21.4 14.1s17.8-5 22-13.3L320 253.7l1.7 3.4c9.5 19 28.9 31 50.1 31H476.3c-3.7 4.3-7.7 8.5-11.9 12.4L283.7 469.1c-7.5 7-17.4 10.9-27.7 10.9s-20.2-3.9-27.7-10.9zM503.7 240h-132c-3 0-5.8-1.7-7.2-4.4l-23.2-46.3c-4.1-8.1-12.4-13.3-21.5-13.3s-17.4 5.1-21.5 13.3l-41.4 82.8L205.9 158.2c-3.9-8.7-12.7-14.3-22.2-14.1s-18.1 5.9-21.8 14.8l-31.8 76.3c-1.2 3-4.2 4.9-7.4 4.9H16c-2.6 0-5 .4-7.3 1.1C3 225.2 0 208.2 0 190.9v-5.8c0-69.9 50.5-129.5 119.4-141C165 36.5 211.4 51.4 244 84l12 12 12-12c32.6-32.6 79-47.5 124.6-39.9C461.5 55.6 512 115.2 512 185.1v5.8c0 16.9-2.8 33.5-8.3 49.1z"></path></svg></i>`;
      }
    }
  }
  updateCounters();
}

function el(tag, className = "", text = "") {
  let element = document.createElement(tag);
  if (className) element.className = className;
  if (text) element.textContent = text;
  return element;
}

function svgIcon({ viewBox, path, className = "", prefix, icon }) {
  let svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", viewBox);
  svg.setAttribute("class", className);
  svg.setAttribute("aria-hidden", "true");
  svg.setAttribute("focusable", "false");
  svg.setAttribute("data-prefix", prefix);
  svg.setAttribute("data-icon", icon);

  let p = document.createElementNS("http://www.w3.org/2000/svg", "path");
  p.setAttribute("fill", "currentColor");
  p.setAttribute("d", path);

  svg.append(p);
  return svg;
}

// function clear
function clear() {
  nameinput.value = "";
  phoneinput.value = "";
  emailinput.value = "";
  addressinput.value = "";
  imageinput.value = "";
  contactinput.value="";
  noteinput.value = "";
  checkfavoriteinput.checked = false;
  checkemergencyinput.checked = false;
}
// Delete
function Delete(index) {
  cardList.splice(index, 1);
  saveData(cardList);
  FavoriteList();
  EmergencyList();
  display();
  displayFav();
  displayEme();
  updateCounters();
}

// Function Valid
function validationName() {
  let regex = /^[a-zA-Z][a-zA-Z0-9 ]{2,19}$/;
  return validationInput(regex, nameinput, NameError);
}
function validationPhone() {
  var phoneRegex = /^(010|011|012|015)\d{8}$/;
  return validationInput(phoneRegex, phoneinput, PhoneError);
}
function validemail() {
  var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return validationInput(emailRegex, emailinput, EmailError);
}
function validationInput(reg, productinput, mssgid) {
  let regex = reg;
  let trem = productinput.value;
  if (regex.test(trem)) {
    productinput.classList.add("is-valid");
    productinput.classList.remove("is-invalid");
    mssgid.classList.add("hidden");
    return true;
  } else {
    productinput.classList.remove("is-valid");
    productinput.classList.add("is-invalid");
    mssgid.classList.remove("hidden");
    return false;
  }
}

// Function Button
closemodel.addEventListener("click", function () {
  showmodel.classList.toggle("hidden");
});
cancelbtn.addEventListener("click", function () {
  showmodel.classList.toggle("hidden");
});
addbtn.addEventListener("click", function () {
  showModel();
  add.classList.remove("hidden");
  update.classList.add("hidden");
  clear();
});
function showModel() {
  showmodel.classList.remove("hidden");
}
function toggleFavorite(fav, divfavorite, index) {
  let isFav = fav.classList.toggle("is-favoret");

  cardList[index].checkfavorite = isFav;
  saveData(cardList);
  FavoriteList();
  displayFav();
  
  if (isFav) {
    fav.innerHTML =
      '<i class="text-amber-400" data-fa-i2svg=""><svg class="svg-inline--fa fa-star" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="star" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512" data-fa-i2svg=""><path fill="currentColor" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"></path></svg></i>';
    divfavorite.classList.remove("hidden");
    divfavorite.classList.add("d-flex");
    countfavorite++;
  } else {
    fav.innerHTML = `<i data-fa-i2svg="">
                                                <svg
                                                    class="svg-inline--fa fa-star"
                                                    aria-hidden="true"
                                                    focusable="false"
                                                    data-prefix="far"
                                                    data-icon="star"
                                                    role="img"
                                                    xmlns="http://www.w3.org/2000/svg"
                                                    viewBox="0 0 576 512"
                                                    data-fa-i2svg=""
                                                >
                                                    <path fill="currentColor" d="M287.9 0c9.2 0 17.6 5.2 21.6 13.5l68.6 141.3 153.2 22.6c9 1.3 16.5 7.6 19.3 16.3s.5 18.1-5.9 24.5L433.6 328.4l26.2 155.6c1.5 9-2.2 18.1-9.6 23.5s-17.3 6-25.3 1.7l-137-73.2L151 509.1c-8.1 4.3-17.9 3.7-25.3-1.7s-11.2-14.5-9.7-23.5l26.2-155.6L31.1 218.2c-6.5-6.4-8.7-15.9-5.9-24.5s10.3-14.9 19.3-16.3l153.2-22.6L266.3 13.5C270.4 5.2 278.7 0 287.9 0zm0 79L235.4 187.2c-3.5 7.1-10.2 12.1-18.1 13.3L99 217.9 184.9 303c5.5 5.5 8.1 13.3 6.8 21L171.4 443.7l105.2-56.2c7.1-3.8 15.6-3.8 22.6 0l105.2 56.2L384.2 324.1c-1.3-7.7 1.2-15.5 6.8-21l85.9-85.1L358.6 200.5c-7.8-1.2-14.6-6.1-18.1-13.3L287.9 79z"></path>
                                                </svg>
                                            </i>`;
    divfavorite.classList.add("hidden");
    divfavorite.classList.remove("d-flex");
    countfavorite--;
  }

  countfav.innerHTML = cardList.filter((c) => c.checkfavorite).length;
}
function toggleEmergency(emer, textemergency, divemergency, index) {
  let isEmer = emer.classList.toggle("is-emergency");

  cardList[index].checkemergency = isEmer;
  saveData(cardList);
  EmergencyList();
  displayEme();
  if (isEmer) {
    emer.innerHTML = `<i class="text-rose-500" data-fa-i2svg=""><svg class="svg-inline--fa fa-heart-pulse" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="heart-pulse" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" data-fa-i2svg=""><path fill="currentColor" d="M228.3 469.1L47.6 300.4c-4.2-3.9-8.2-8.1-11.9-12.4h87c22.6 0 43-13.6 51.7-34.5l10.5-25.2 49.3 109.5c3.8 8.5 12.1 14 21.4 14.1s17.8-5 22-13.3L320 253.7l1.7 3.4c9.5 19 28.9 31 50.1 31H476.3c-3.7 4.3-7.7 8.5-11.9 12.4L283.7 469.1c-7.5 7-17.4 10.9-27.7 10.9s-20.2-3.9-27.7-10.9zM503.7 240h-132c-3 0-5.8-1.7-7.2-4.4l-23.2-46.3c-4.1-8.1-12.4-13.3-21.5-13.3s-17.4 5.1-21.5 13.3l-41.4 82.8L205.9 158.2c-3.9-8.7-12.7-14.3-22.2-14.1s-18.1 5.9-21.8 14.8l-31.8 76.3c-1.2 3-4.2 4.9-7.4 4.9H16c-2.6 0-5 .4-7.3 1.1C3 225.2 0 208.2 0 190.9v-5.8c0-69.9 50.5-129.5 119.4-141C165 36.5 211.4 51.4 244 84l12 12 12-12c32.6-32.6 79-47.5 124.6-39.9C461.5 55.6 512 115.2 512 185.1v5.8c0 16.9-2.8 33.5-8.3 49.1z"></path></svg></i>`;
    textemergency.classList.remove("hidden");
    textemergency.classList.add("d-inline-flex");
    divemergency.classList.remove("hidden");
    divemergency.classList.add("d-flex");
  } else {
    emer.innerHTML = `<i data-fa-i2svg="">
                                                <svg
                                                    class="svg-inline--fa fa-heart"
                                                    aria-hidden="true"
                                                    focusable="false"
                                                    data-prefix="far"
                                                    data-icon="heart"
                                                    role="img"
                                                    xmlns="http://www.w3.org/2000/svg"
                                                    viewBox="0 0 512 512"
                                                    data-fa-i2svg=""
                                                >
                                                    <path fill="currentColor" d="M225.8 468.2l-2.5-2.3L48.1 303.2C17.4 274.7 0 234.7 0 192.8v-3.3c0-70.4 50-130.8 119.2-144C158.6 37.9 198.9 47 231 69.6c9 6.4 17.4 13.8 25 22.3c4.2-4.8 8.7-9.2 13.5-13.3c3.7-3.2 7.5-6.2 11.5-9c0 0 0 0 0 0C313.1 47 353.4 37.9 392.8 45.4C462 58.6 512 119.1 512 189.5v3.3c0 41.9-17.4 81.9-48.1 110.4L288.7 465.9l-2.5 2.3c-8.2 7.6-19 11.9-30.2 11.9s-22-4.2-30.2-11.9zM239.1 145c-.4-.3-.7-.7-1-1.1l-17.8-20c0 0-.1-.1-.1-.1c0 0 0 0 0 0c-23.1-25.9-58-37.7-92-31.2C81.6 101.5 48 142.1 48 189.5v3.3c0 28.5 11.9 55.8 32.8 75.2L256 430.7 431.2 268c20.9-19.4 32.8-46.7 32.8-75.2v-3.3c0-47.3-33.6-88-80.1-96.9c-34-6.5-69 5.4-92 31.2c0 0 0 0-.1 .1s0 0-.1 .1l-17.8 20c-.3 .4-.7 .7-1 1.1c-4.5 4.5-10.6 7-16.9 7s-12.4-2.5-16.9-7z"></path>
                                                </svg>
                                            </i>`;
    textemergency.classList.add("hidden");
    textemergency.classList.remove("d-inline-flex");
    divemergency.classList.add("hidden");
    divemergency.classList.remove("d-flex");
  }
  updateCounters();
}

// function input
function emailContact(email) {
  window.location.href = `mailot${email}`;
}

function updateCounters() {
  const favCount = cardList.filter((c) => c.checkfavorite).length;
  const emerCount = cardList.filter((c) => c.checkemergency).length;
  const totalCount = cardList.length;

  countfav.innerHTML = favCount;
  countemer.innerHTML = emerCount;
  countTotel.innerHTML = totalCount;
}
function getInitials(name) {
  let parts = name
    .trim()
    .split(" ")
    .filter((p) => p !== "");

  if (parts.length === 1) {
    return parts[0][0].toUpperCase();
  }

  let first = parts[0][0];
  let last = parts[parts.length - 1][0];
  return (first + last).toUpperCase();
}
/*----Seaction Favorite---- */

function EmergencyList() {
  emergencyList = cardList
  .filter(contact => contact.checkemergency)
  .map(contact => ({
    name: contact.name,
    phone: contact.phone,
    getname: getInitials(contact.name),
  }));
}
/*----Seaction Favorite---- */

function FavoriteList() {
  favList = cardList
    .filter(contact => contact.checkfavorite)
    .map(contact => ({
      name: contact.name,
      phone: contact.phone,
      getname: getInitials(contact.name),
    }));
}

function displayFav() {
  let containerFavorite = document.getElementById("favorites-section");

  containerFavorite.innerHTML = "";

  for (let i = 0; i < favList.length; i++) {
    let containerfav = el(
      "div",
      "d-flex align-items-center gap--3 p-2.5 bg-gray-50 hover:bg-amber-50 rounded-4 cursor-pointer group"
    );

    let containerText = el("div", "flex-shrink-0");
    containerText.append(
      el(
        "div",
        "w-10 h-10 text-lg rounded-3 bg-linear-to-br from-rose-500 to-pink-600 d-flex align-items-center justify-content-center text-white fw-semibold shadow-sm",
        favList[i].getname
      )
    );

    let containerNumber = el("div", "flex-1 min-w-0");
    containerNumber.append(
      el(
        "h4",
        "m-0 fw-semibold text-gray-900 text-base truncate",
        favList[i].name
      ),
      el("p", "m-0 text-xs text-gray-500 truncate", favList[i].phone)
    );

    let a = el(
      "a",
      "w-8 h-8 bg-emerald-50 text-emerald-600 rounded-3 group-hover:bg-emerald-500 group-hover:text-white d-flex align-items-center justify-content-center flex-shrink-0"
    );
    a.href = `tel:${favList[i].phone}`;

    let a_i = el("i", "text-xs");
    a_i.append(
      svgIcon({
        viewBox: "0 0 512 512",
        prefix: "fas",
        icon: "phone",
        className: "svg-inline--fa fa-phone",
        path:
          "M164.9 24.6c-7.7-18.6-28-28.5-47.4-23.2l-88 24C12.1 30.2 0 46 0 64C0 311.4 200.6 512 448 512c18 0 33.8-12.1 38.6-29.5l24-88c5.3-19.4-4.6-39.7-23.2-47.4l-96-40c-16.3-6.8-35.2-2.1-46.3 11.6L304.7 368C234.3 334.7 177.3 277.7 144 207.3L193.3 167c13.7-11.2 18.4-30 11.6-46.3l-40-96z",
      })
    );

    a.append(a_i);
    containerfav.append(containerText, containerNumber, a);
    containerFavorite.append(containerfav);
  }
}

function displayEme() {
  let containerEmergency = document.getElementById("emergency-contacts");

  containerEmergency.innerHTML ="";

  for (let i = 0; i < emergencyList.length; i++) {
    let containerEme = el(
      "div",
      "d-flex align-items-center gap--3 p-2.5 bg-gray-50 hover:bg-amber-50 rounded-4 cursor-pointer group"
    );

    let containerText = el("div", "flex-shrink-0");
    containerText.append(
      el(
        "div",
        "w-10 h-10 text-lg rounded-3 bg-linear-to-br from-rose-500 to-pink-600 d-flex align-items-center justify-content-center text-white fw-semibold shadow-sm",
        emergencyList[i].getname
      )
    );

    let containerNumber = el("div", "flex-1 min-w-0");
    containerNumber.append(
      el(
        "h4",
        "m-0 fw-semibold text-gray-900 text-base truncate",
        emergencyList[i].name
      ),
      el("p", "m-0 text-xs text-gray-500 truncate", emergencyList[i].phone)
    );

    let a = el(
      "a",
      "w-8 h-8 bg-emerald-50 text-emerald-600 rounded-3 group-hover:bg-emerald-500 group-hover:text-white d-flex align-items-center justify-content-center flex-shrink-0"
    );
    a.href = `tel:${emergencyList[i].phone}`;

    let a_i = el("i", "text-xs");
    a_i.append(
      svgIcon({
        viewBox: "0 0 512 512",
        prefix: "fas",
        icon: "phone",
        className: "svg-inline--fa fa-phone",
        path:
          "M164.9 24.6c-7.7-18.6-28-28.5-47.4-23.2l-88 24C12.1 30.2 0 46 0 64C0 311.4 200.6 512 448 512c18 0 33.8-12.1 38.6-29.5l24-88c5.3-19.4-4.6-39.7-23.2-47.4l-96-40c-16.3-6.8-35.2-2.1-46.3 11.6L304.7 368C234.3 334.7 177.3 277.7 144 207.3L193.3 167c13.7-11.2 18.4-30 11.6-46.3l-40-96z",
      })
    );

    a.append(a_i);
    containerEme.append(containerText, containerNumber, a);
    containerEmergency.append(containerEme);
  }
}
/* Update Data */
function Edit(index) {
    showmodel.classList.toggle("hidden");
    nameinput.value = cardList[index].name;
    phoneinput.value = cardList[index].phone;
    emailinput.value = cardList[index].email;
    addressinput.value = cardList[index].address;
    contactinput.options[contactinput.selectedIndex].text = cardList[index].contact;
    noteinput.value = cardList[index].description;
    checkfavoriteinput.checked = cardList[index].checkfavorite;
    checkemergencyinput.checked = cardList[index].checkemergency;
    indexupdate = index;
    
}

function Updateproduct() {
    if (validationName() && validationPhone() && validemail()) {
            updateProductData();
    } else {
        alert("Please enter valid product details!");
    }
}
function updateProductData() {
    let product = {
        name: nameinput.value,
      phone: phoneinput.value,
      email: emailinput.value,
      address: addressinput.value,
      contact: contactinput.options[contactinput.selectedIndex].text,
      description: noteinput.value,
      checkfavorite: checkfavoriteinput.checked,
      checkemergency: checkemergencyinput.checked,
        
    };
    cardList.splice(indexupdate, 1, product);
    saveData(cardList);
    FavoriteList();
    EmergencyList();
    display();
    displayFav();
    displayEme();
    updateCounters();

    clear();
    showmodel.classList.toggle("hidden");
  }