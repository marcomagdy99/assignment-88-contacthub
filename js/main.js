var fullNameInput = document.getElementById("fullName");
var emailInput = document.getElementById("emailAddress");
var phoneInput = document.getElementById("phoneNumber");
var addressInput = document.getElementById("address");
var groupInput = document.getElementById("group");
var notesInput = document.getElementById("notes");
var isFavoriteInput = document.getElementById("isFavorite");
var isEmergencyInput = document.getElementById("isEmergency");
var searchInput = document.getElementById("searchInput");
var photoInput = document.getElementById("photoInput");
var rowData = document.getElementById("rowData");

var contactList = [];
var productDataFromLocalStorage = localStorage.getItem("contactData");

// if (productDataFromLocalStorage != null) {
//   contactList = JSON.parse(productDataFromLocalStorage);
//   displayContact();
// }

if (productDataFromLocalStorage) {
  contactList = JSON.parse(productDataFromLocalStorage);
  displayContact();
}

displayFavorites();
displayEmergency();
displayTotal();

function saveContact() {
  if (!validateContact()) {
    Swal.fire({
      title: "Invalid Input!",
      text: "Please check the highlighted fields.",
      icon: "error",
    });
    return;
  }

  var photoPath = "";
  if (photoInput.files[0]) {
    photoPath = `./images/${photoInput.files[0].name}`;
  }

  var contactObject = {
    fullName: fullNameInput.value,
    email: emailInput.value,
    phone: phoneInput.value,
    address: addressInput.value,
    group: groupInput.value,
    notes: notesInput.value,
    isFavorite: isFavoriteInput.checked,
    isEmergency: isEmergencyInput.checked,
    photo: photoPath,
  };

  contactList.push(contactObject);
  displayContact();
  clearData();
  window.localStorage.setItem("contactData", JSON.stringify(contactList));

  Swal.fire({
    title: "Contact Saved!",
    icon: "success",
    draggable: true,
  });
  displayFavorites();
  displayEmergency();
}

function displayContact() {
  var box = "";

  for (var i = 0; i < contactList.length; i++) {
    var familyClass = "";
    var emergencyClass = "";
    var otherClass = "";

    if (
      contactList[i].isFavorite === true &&
      contactList[i].isEmergency === true
    ) {
      familyClass = "";
      emergencyClass = "";
      otherClass = "d-none";
    } else if (contactList[i].isEmergency === true) {
      familyClass = "d-none";
      emergencyClass = "";
      otherClass = "d-none";
    } else if (contactList[i].isFavorite === true) {
      familyClass = "";
      emergencyClass = "d-none";
      otherClass = "d-none";
    } else {
      familyClass = "d-none";
      emergencyClass = "d-none";
      otherClass = "";
    }

    var starActive = "";
    var starIcon = "far";

    if (contactList[i].isFavorite === true) {
      starActive = "active";
      starIcon = "fas";
    }

    var heartActive = "";
    var heartIcon = "far";

    if (contactList[i].isEmergency === true) {
      heartActive = "active";
      heartIcon = "fas";
    }

    box += `
    <div class="col-md-6">
      <div class="contact-card">
        <div class="contact-header">
          <div class="contact-avatar bg-danger">
            ${getAvatar(contactList[i], "AL")}
          </div>
          <div class="contact-info">
            <h4>${contactList[i].fullName}</h4>
          </div>
        </div>
        <div class="contact-details">
          <div class="contact-detail phone">
            <i class="fas fa-phone"></i>
            <span>${contactList[i].phone}</span>
          </div>
          <div class="contact-detail email">
            <i class="fas fa-envelope"></i>
            <span>${contactList[i].email}</span>
          </div>
          <div class="contact-detail address">
            <i class="fas fa-map-marker-alt"></i>
            <span>${contactList[i].address}</span>
          </div>
        </div>
        <div class="contact-tags">
          <span class="tag other ${otherClass}">Other</span>
          <span class="tag family ${familyClass}">Family</span>
          <span class="tag emergency ${emergencyClass}">
            <i class="fas fa-heartbeat"></i> Emergency
          </span>
        </div>
        <div class="contact-actions">
        <a href="tel:${contactList[i].phone}" title="Call" class='contact-action call'>
            <i class="fas fa-phone"></i>
          </a>
          <a class="contact-action email" href="mailto:${contactList[i].email}" title="Email">
            <i class="fas fa-envelope"></i>
          </a>
          <button onclick="toggleFavorite(${i})" class="contact-action favorite ${starActive}" title="Favorite">
            <i class="${starIcon} fa-star"></i>
          </button>
          <button onclick="toggleEmergency(${i})" class="contact-action emergency ${heartActive}" title="Emergency">
            <i class="${heartIcon} fa-heart"></i>
          </button>
          <button data-bs-toggle="modal" data-bs-target="#addContactModal" onclick="readyUpdateContact(${i})" class="contact-action" title="Edit">
            <i class="fas fa-edit"></i>
          </button>
          <button onclick="deleteContact (${i})" class="contact-action delete" title="Delete">
            <i class="fas fa-trash"></i>
          </button>
        </div>
      </div>
    </div>
    `;
  }

  rowData.innerHTML = box;
  displayFavorites();
  displayEmergency();
  displayTotal();
}

function clearData() {
  fullNameInput.value = "";
  emailInput.value = "";
  phoneInput.value = "";
  addressInput.value = "";
  groupInput.value = "";
  notesInput.value = "";
  isFavoriteInput.checked = false;
  isEmergencyInput.checked = false;

  fullNameInput.classList.remove("is-valid", "is-invalid");
  phoneInput.classList.remove("is-valid", "is-invalid");
  emailInput.classList.remove("is-valid", "is-invalid");
  photoInput.value = "";

  document.getElementById("saveContactBtn").classList.remove("d-none");
  document.getElementById("updateContactBtn").classList.add("d-none");
}

function deleteContact(index) {
  Swal.fire({
    title: "Are you sure?",
    text: "You won't be able to revert this!",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#3085d6",
    cancelButtonColor: "#d33",
    confirmButtonText: "Yes, delete it!",
  }).then((result) => {
    if (result.isConfirmed) {
      contactList.splice(index, 1);
      displayContact();
      window.localStorage.setItem("contactData", JSON.stringify(contactList));

      Swal.fire({
        title: "Deleted!",
        text: "Your file has been deleted.",
        icon: "success",
      });
    }
  });
  displayFavorites();
}

var updatedIndex = 0;

function readyUpdateContact(index) {
  updatedIndex = index;
  fullNameInput.value = contactList[index].fullName;
  emailInput.value = contactList[index].email;
  phoneInput.value = contactList[index].phone;
  addressInput.value = contactList[index].address;
  groupInput.value = contactList[index].group;
  notesInput.value = contactList[index].notes;
  isFavoriteInput.checked = contactList[index].isFavorite;
  isEmergencyInput.checked = contactList[index].isEmergency;

  document.getElementById("saveContactBtn").classList.add("d-none");
  document.getElementById("updateContactBtn").classList.remove("d-none");
}

function updateContact() {
  if (!validateContact()) {
    Swal.fire({
      title: "Invalid Input!",
      text: "Please check the highlighted fields.",
      icon: "error",
    });
    return;
  }

  var photoPath = contactList[updatedIndex].photo;
  if (photoInput.files[0]) {
    photoPath = `./images/${photoInput.files[0].name}`;
  }

  var contactObject = {
    fullName: fullNameInput.value,
    email: emailInput.value,
    phone: phoneInput.value,
    address: addressInput.value,
    group: groupInput.value,
    notes: notesInput.value,
    isFavorite: isFavoriteInput.checked,
    isEmergency: isEmergencyInput.checked,
    photo: photoPath,
  };

  contactList.splice(updatedIndex, 1, contactObject);

  displayContact();
  clearData();
  window.localStorage.setItem("contactData", JSON.stringify(contactList));
  displayFavorites();
}

function searchContact() {
  var box = "";

  for (var i = 0; i < contactList.length; i++) {
    if (
      contactList[i].fullName
        .toLowerCase()
        .includes(searchInput.value.trim().toLowerCase()) ||
      contactList[i].phone
        .toLowerCase()
        .includes(searchInput.value.trim().toLowerCase()) ||
      contactList[i].email
        .toLowerCase()
        .includes(searchInput.value.trim().toLowerCase())
    ) {
      var familyClass = "";
      var emergencyClass = "";
      var otherClass = "";

      if (
        contactList[i].isFavorite === true &&
        contactList[i].isEmergency === true
      ) {
        familyClass = "";
        emergencyClass = "";
        otherClass = "d-none";
      } else if (contactList[i].isEmergency === true) {
        familyClass = "d-none";
        emergencyClass = "";
        otherClass = "d-none";
      } else if (contactList[i].isFavorite === true) {
        familyClass = "";
        emergencyClass = "d-none";
        otherClass = "d-none";
      } else {
        familyClass = "d-none";
        emergencyClass = "d-none";
        otherClass = "";
      }

      var starActive = "";
      var starIcon = "far";

      if (contactList[i].isFavorite === true) {
        starActive = "active";
        starIcon = "fas";
      }

      var heartActive = "";
      var heartIcon = "far";

      if (contactList[i].isEmergency === true) {
        heartActive = "active";
        heartIcon = "fas";
      }

      box += `
    <div class="col-md-6">
      <div class="contact-card">
        <div class="contact-header">
          <div class="contact-avatar bg-danger">
            ${getAvatar(contactList[i], "AL")}
          </div>
          <div class="contact-info">
            <h4>${contactList[i].fullName}</h4>
          </div>
        </div>
        <div class="contact-details">
          <div class="contact-detail phone">
            <i class="fas fa-phone"></i>
            <span>${contactList[i].phone}</span>
          </div>
          <div class="contact-detail email">
            <i class="fas fa-envelope"></i>
            <span>${contactList[i].email}</span>
          </div>
          <div class="contact-detail address">
            <i class="fas fa-map-marker-alt"></i>
            <span>${contactList[i].address}</span>
          </div>
        </div>
        <div class="contact-tags">
          <span class="tag other ${otherClass}">Other</span>
          <span class="tag family ${familyClass}">Family</span>
          <span class="tag emergency ${emergencyClass}">
            <i class="fas fa-heartbeat"></i> Emergency
          </span>
        </div>
        <div class="contact-actions">
        <a href="tel:${contactList[i].phone}" title="Call" class='contact-action call'>
            <i class="fas fa-phone"></i>
          </a>
          <a class="contact-action email" href="mailto:${contactList[i].email}" title="Email">
            <i class="fas fa-envelope"></i>
          </a>
          <button onclick="toggleFavorite(${i})" class="contact-action favorite ${starActive}" title="Favorite">
            <i class="${starIcon} fa-star"></i>
          </button>
          <button onclick="toggleEmergency(${i})" class="contact-action emergency ${heartActive}" title="Emergency">
            <i class="${heartIcon} fa-heart"></i>
          </button>
          <button data-bs-toggle="modal" data-bs-target="#addContactModal" onclick="readyUpdateContact(${i})" class="contact-action" title="Edit">
            <i class="fas fa-edit"></i>
          </button>
          <button onclick="deleteContact (${i})" class="contact-action delete" title="Delete">
            <i class="fas fa-trash"></i>
          </button>
        </div>
      </div>
    </div>
    `;
    }
  }
  if (box === "") {
    box = '<p class="alert alert-danger text-center">No contacts found</p>';
  }
  rowData.innerHTML = box;
}

function displayTotal() {
  var totalCount = contactList.length;
  document.getElementById("totalContacts").innerHTML = totalCount;
  document.getElementById("contactsCount").innerHTML = totalCount;
}

function toggleFavorite(index) {
  if (contactList[index].isFavorite === true) {
    contactList[index].isFavorite = false;
  } else {
    contactList[index].isFavorite = true;
  }

  localStorage.setItem("contactData", JSON.stringify(contactList));
  displayContact();
  displayFavorites();
}

function displayFavorites() {
  var favBox = "";
  var favCount = 0;

  for (var i = 0; i < contactList.length; i++) {
    if (contactList[i].isFavorite === true) {
      favCount++;
      favBox += `
            <div class="sidebar-contact-card">
                      <div class="sidebar-contact-avatar" style="background: #3b82f6">
                        ${getAvatar(contactList[i], "SG")}
                      </div>
                      <div class="sidebar-contact-info">
                        <h5>${contactList[i].fullName}</h5>
                        <p>${contactList[i].phone}</p>
                      </div>
                        <a href="tel:${contactList[i].phone}" class="sidebar-call-btn favorites-call">
                  <i class="fas fa-phone"></i>
                </a>
                    </div>
                    `;
    }
  }

  if (favBox === "") {
    favBox = "<p class='text-center'>No Favorite Contact</p>";
  }
  document.getElementById("favoritesList").innerHTML = favBox;
  document.getElementById("favoritesCount").innerHTML = favCount;
}

function toggleEmergency(index) {
  if (contactList[index].isEmergency === true) {
    contactList[index].isEmergency = false;
  } else {
    contactList[index].isEmergency = true;
  }

  localStorage.setItem("contactData", JSON.stringify(contactList));
  displayContact();
  displayEmergency();
}

function displayEmergency() {
  var emergencyBox = "";
  var emergencyCount = 0;

  for (var i = 0; i < contactList.length; i++) {
    if (contactList[i].isEmergency === true) {
      emergencyCount++;
      emergencyBox += `
            <div class="sidebar-contact-card">
                      <div class="sidebar-contact-avatar" style="background: #3b82f6">
                        ${getAvatar(contactList[i], "SG")}
                      </div>
                      <div class="sidebar-contact-info">
                        <h5>${contactList[i].fullName}</h5>
                        <p>${contactList[i].phone}</p>
                      </div>
                        <a href="tel:${contactList[i].phone}" class="sidebar-call-btn emergency-call">
                  <i class="fas fa-phone"></i>
                </a>
                    </div>
                    `;
    }
  }

  if (emergencyBox === "") {
    emergencyBox = "<p class='text-center'>No Emergency Contact</p>";
  }
  document.getElementById("emergencyList").innerHTML = emergencyBox;
  document.getElementById("emergencyCount").innerHTML = emergencyCount;
}

function setFieldValid(input, isValid) {
  input.classList.toggle("is-valid", isValid);
  input.classList.toggle("is-invalid", !isValid);
  return isValid;
}

function validateContact() {
  var nameRegex = /^[a-zA-Z\u0600-\u06FF\s]{3,50}$/;
  var phoneRegex = /^01[0125][0-9]{8}$/;
  var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  var isNameValid = setFieldValid(fullNameInput, nameRegex.test(fullNameInput.value.trim()));
  var isPhoneValid = setFieldValid(phoneInput, phoneRegex.test(phoneInput.value.trim()));

  var isEmailValid = setFieldValid(emailInput, emailRegex.test(emailInput.value.trim()));

  return isNameValid && isPhoneValid && isEmailValid;
}

function getAvatar(contact, fallbackText) {
  if (contact.photo) {
    return `<img src="${contact.photo}" alt="${contact.fullName}">`;
  }
  return fallbackText;
}
