// ======================================================
// MERICAL BEAUTY SALON - MAIN JAVASCRIPT
// HTML + CSS + VANILLA JAVASCRIPT ONLY
// ======================================================

document.addEventListener("DOMContentLoaded", () => {

  // ======================================================
  // 1. MOBILE NAVIGATION
  // ======================================================

  const menuToggle = document.getElementById("menuToggle");
  const mobileNav = document.getElementById("mobileNav");

  if (menuToggle && mobileNav) {

    menuToggle.addEventListener("click", () => {
      mobileNav.classList.toggle("open");
    });

  }


  // ======================================================
  // 2. SMOOTH SCROLL
  // ======================================================

  document.querySelectorAll("[data-scroll]").forEach(button => {

    button.addEventListener("click", () => {

      const targetId = button.dataset.scroll;
      const target = document.getElementById(targetId);

      if (target) {

        target.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });

        mobileNav?.classList.remove("open");

      }

    });

  });


  // ======================================================
  // 3. SECTION REVEAL
  // ======================================================

  const revealSections =
    document.querySelectorAll(".section-reveal");

  if ("IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver(
      entries => {

        entries.forEach(entry => {

          if (entry.isIntersecting) {

            entry.target.classList.add("visible");

            revealObserver.unobserve(entry.target);

          }

        });

      },
      {
        threshold:0.08,
        rootMargin:"0px 0px -50px 0px"
      }
    );

    revealSections.forEach(section => {
      revealObserver.observe(section);
    });

  } else {

    revealSections.forEach(section => {
      section.classList.add("visible");
    });

  }


  // ======================================================
  // 4. SERVICE DATA
  // ======================================================

  const services = [

    {
      category:"Hair",
      icon:"✂",
      items:[
        ["Step Cascading Haircut","Professional layered haircut",2000],
        ["Hair Trim","Clean and precise trimming",800],
        ["Hair Styling","Party and event styling",1500],
        ["Hair Wash & Blow Dry","Fresh salon finish",1000]
      ]
    },

    {
      category:"Facials",
      icon:"✦",
      items:[
        ["Gold Glowing Facial","Luxury skin brightening facial",1800],
        ["Korean Glass Rice Facial","Glass-skin inspired treatment",2500],
        ["Deep Cleansing Facial","Pore cleansing and hydration",1500],
        ["Skin Polish","Brightening and polishing treatment",1200]
      ]
    },

    {
      category:"Threading & Waxing",
      icon:"♡",
      items:[
        ["Eyebrow Threading","Symmetric eyebrow shaping",120],
        ["Upper Lip Threading","Gentle facial threading",100],
        ["Full Face Threading","Complete facial shaping",400],
        ["Full Arms Wax","Smooth and clean finish",700]
      ]
    },

    {
      category:"Makeup",
      icon:"💄",
      items:[
        ["Party Makeup","Elegant party-ready makeup",3000],
        ["Professional Makeup","Camera-ready premium makeup",2500],
        ["Bridal Makeup (Baraat)","Complete bridal transformation",10000],
        ["Valima Makeup","Soft luxury bridal look",10000]
      ]
    },

    {
      category:"Skin",
      icon:"✧",
      items:[
        ["Whitening Bleach & Polish Combo","Brightening skin treatment",1200],
        ["Face Bleach","Gentle facial brightening",700],
        ["Acne Care Facial","Deep cleansing skin care",1800],
        ["Hydrating Facial","Moisture restoration treatment",1600]
      ]
    },

    {
      category:"Bridal",
      icon:"♕",
      items:[
        ["Bridal Baraat Glow","Traditional luxury bridal look",10000],
        ["Valima Grace Styling","Soft elegant Valima look",10000],
        ["Bridal Hair Styling","Wedding hair styling",3000],
        ["Bridal Consultation","Personalized bridal planning",1000]
      ]
    }

  ];


  // ======================================================
  // 5. SERVICE ELEMENTS
  // ======================================================

  const serviceTabs =
    document.getElementById("serviceTabs");

  const serviceGrid =
    document.getElementById("serviceGrid");

  const serviceSearch =
    document.getElementById("serviceSearch");

  const serviceCount =
    document.getElementById("serviceCount");

  const clearSearch =
    document.getElementById("clearSearch");

  let activeCategory = "All";


  // ======================================================
  // 6. CREATE SERVICE SELECT OPTIONS
  // ======================================================

  const bookingService =
    document.getElementById("bookingService");

  if (bookingService) {

    services.forEach(category => {

      const group =
        document.createElement("optgroup");

      group.label = category.category;

      category.items.forEach(item => {

        const option =
          document.createElement("option");

        option.value = item[0];

        option.textContent =
          `${item[0]} — Rs. ${item[2].toLocaleString("en-PK")}`;

        option.dataset.price = item[2];
        option.dataset.category = category.category;

        group.appendChild(option);

      });

      bookingService.appendChild(group);

    });

  }


  // ======================================================
  // 7. SERVICE TABS
  // ======================================================

  if (serviceTabs) {

    serviceTabs.innerHTML = `
      <button class="active" data-category="All">
        All
      </button>

      ${services.map(service => `
        <button data-category="${service.category}">
          ${service.category}
        </button>
      `).join("")}
    `;


    serviceTabs
      .querySelectorAll("button")
      .forEach(button => {

        button.addEventListener("click", () => {

          serviceTabs
            .querySelectorAll("button")
            .forEach(btn => {
              btn.classList.remove("active");
            });

          button.classList.add("active");

          activeCategory =
            button.dataset.category;

          renderServices();

        });

      });

  }


  // ======================================================
  // 8. RENDER SERVICES
  // ======================================================

  function renderServices() {

    if (!serviceGrid) return;

    const searchText =
      serviceSearch
        ? serviceSearch.value.toLowerCase().trim()
        : "";

    let filtered = [];


    services.forEach(service => {

      if (
        activeCategory !== "All" &&
        service.category !== activeCategory
      ) {
        return;
      }


      service.items.forEach(item => {

        const name =
          item[0].toLowerCase();

        const desc =
          item[1].toLowerCase();


        if (
          !searchText ||
          name.includes(searchText) ||
          desc.includes(searchText)
        ) {

          filtered.push({
            category:service.category,
            icon:service.icon,
            name:item[0],
            desc:item[1],
            price:item[2]
          });

        }

      });

    });


    if (serviceCount) {
      serviceCount.textContent = filtered.length;
    }


    if (!filtered.length) {

      serviceGrid.innerHTML = `
        <div class="no-results">
          <h3>No treatments found</h3>
          <p>Try another search or category.</p>
        </div>
      `;

      return;

    }


    const grouped = {};


    filtered.forEach(item => {

      if (!grouped[item.category]) {

        grouped[item.category] = {
          icon:item.icon,
          items:[]
        };

      }

      grouped[item.category].items.push(item);

    });


    serviceGrid.innerHTML =
      Object.entries(grouped)
        .map(([category,data]) => {

          return `
            <article class="service-card">

              <div class="service-head">

                <div class="service-icon">
                  ${data.icon}
                </div>

                <div>
                  <h3>${category}</h3>

                  <p>
                    Professional salon treatments
                  </p>
                </div>

              </div>

              ${data.items.map(item => `

                <div class="service-row">

                  <div>

                    <span class="service-name">
                      ${item.name}
                    </span>

                    <span class="service-desc">
                      ${item.desc}
                    </span>

                  </div>

                  <span class="price">
                    Rs. ${item.price.toLocaleString("en-PK")}
                  </span>

                  <button
                    class="book-mini"
                    data-book-service="${item.name}"
                  >
                    Book
                  </button>

                </div>

              `).join("")}

            </article>
          `;

        })
        .join("");


    attachBookingButtons();

  }


  // ======================================================
  // 9. SEARCH
  // ======================================================

  if (serviceSearch) {

    serviceSearch.addEventListener(
      "input",
      renderServices
    );

  }


  if (clearSearch) {

    clearSearch.addEventListener("click", () => {

      serviceSearch.value = "";

      renderServices();

    });

  }


  renderServices();


  // ======================================================
  // 10. BOOK SERVICE BUTTONS
  // ======================================================

  function attachBookingButtons() {

    document
      .querySelectorAll("[data-book-service]")
      .forEach(button => {

        button.addEventListener("click", () => {

          const serviceName =
            button.dataset.bookService;

          selectBookingService(serviceName);

        });

      });

  }


  // ======================================================
  // 11. SELECT SERVICE IN BOOKING FORM
  // ======================================================

  function selectBookingService(serviceName) {

    if (!bookingService) return;

    const options =
      bookingService.querySelectorAll("option");

    let found = false;

    options.forEach(option => {

      if (option.value === serviceName) {

        bookingService.value =
          serviceName;

        found = true;

      }

    });


    if (!found) {

      const option =
        Array.from(options).find(
          item =>
            item.value.toLowerCase() ===
            serviceName.toLowerCase()
        );

      if (option) {
        bookingService.value =
          option.value;
      }

    }


    updateBookingSummary();


    const appointment =
      document.getElementById("appointment");

    if (appointment) {

      appointment.scrollIntoView({
        behavior:"smooth",
        block:"start"
      });

    }


    setTimeout(() => {

      showToast(
        `${serviceName} selected for booking`
      );

    },500);

  }


  // ======================================================
  // 12. BRIDAL BOOKING BUTTON
  // ======================================================

  document
    .querySelectorAll("[data-book]")
    .forEach(button => {

      button.addEventListener("click", () => {

        const data =
          button.dataset.book.split("|");

        const serviceName = data[0];

        selectBookingService(serviceName);

      });

    });


  // ======================================================
  // 13. QUICK PRICE GUIDE
  // ======================================================

  const quickRates =
    document.getElementById("quickRates");

  if (quickRates) {

    const quickItems = [

      ["Gold Glowing Facial","Rs. 1,800"],
      ["Korean Glass Rice Facial","Rs. 2,500"],
      ["Eyebrow Threading","Rs. 120"],
      ["Full Face Threading","Rs. 400"],
      ["Party Makeup","Rs. 3,000"],
      ["Bridal Makeup","Rs. 10,000"],
      ["Hair Styling","Rs. 1,500"],
      ["Haircut","Rs. 2,000"]

    ];


    quickRates.innerHTML =
      quickItems.map(item => `

        <div class="quick-item">

          <div>
            <b>${item[0]}</b>
            <small>Professional treatment</small>
          </div>

          <strong>${item[1]}</strong>

        </div>

      `).join("");

  }


  // ======================================================
  // 14. TOAST
  // ======================================================

  const toast =
    document.getElementById("toast");


  function showToast(message) {

    if (!toast) return;

    toast.textContent = message;

    toast.classList.add("show");


    setTimeout(() => {

      toast.classList.remove("show");

    },3000);

  }


  // ======================================================
  // 15. DATE SETUP
  // ======================================================

  const bookingDate =
    document.getElementById("bookingDate");

  if (bookingDate) {

    const today =
      new Date();

    const year =
      today.getFullYear();

    const month =
      String(today.getMonth() + 1)
        .padStart(2,"0");

    const day =
      String(today.getDate())
        .padStart(2,"0");

    const todayString =
      `${year}-${month}-${day}`;

    bookingDate.min = todayString;

  }


  // ======================================================
  // 16. BOOKING SUMMARY
  // ======================================================

  const selectedServiceText =
    document.getElementById(
      "selectedServiceText"
    );

  const selectedDateText =
    document.getElementById(
      "selectedDateText"
    );


  function updateBookingSummary() {

    if (selectedServiceText) {

      if (bookingService?.value) {

        selectedServiceText.textContent =
          bookingService.value;

      } else {

        selectedServiceText.textContent =
          "No service selected";

      }

    }


    if (selectedDateText) {

      if (bookingDate?.value) {

        const date =
          new Date(
            bookingDate.value + "T00:00:00"
          );

        selectedDateText.textContent =
          date.toLocaleDateString(
            "en-PK",
            {
              day:"numeric",
              month:"short",
              year:"numeric"
            }
          );

      } else {

        selectedDateText.textContent = "—";

      }

    }

  }


  bookingService?.addEventListener(
    "change",
    updateBookingSummary
  );

  bookingDate?.addEventListener(
    "change",
    updateBookingSummary
  );


  // ======================================================
  // 17. BOOKING FORM
  // ======================================================

  const bookingForm =
    document.getElementById("bookingForm");

  const bookingSuccess =
    document.getElementById("bookingSuccess");


  if (bookingForm) {

    bookingForm.addEventListener(
      "submit",
      event => {

        event.preventDefault();


        clearErrors();


        const name =
          document.getElementById(
            "clientName"
          ).value.trim();

        const phone =
          document.getElementById(
            "clientPhone"
          ).value.trim();

        const email =
          document.getElementById(
            "clientEmail"
          ).value.trim();

        const service =
          bookingService.value;

        const date =
          bookingDate.value;

        const time =
          document.getElementById(
            "bookingTime"
          ).value;

        const message =
          document.getElementById(
            "bookingMessage"
          ).value.trim();


        let valid = true;


        // NAME

        if (name.length < 2) {

          showError(
            "nameError",
            "Please enter your full name."
          );

          valid = false;

        }


        // PHONE

        const phonePattern =
          /^(\+92|0092|0)?3[0-9]{9}$/;

        const cleanPhone =
          phone.replace(/[\s-]/g,"");


        if (!phonePattern.test(cleanPhone)) {

          showError(
            "phoneError",
            "Enter a valid Pakistani mobile number."
          );

          valid = false;

        }


        // SERVICE

        if (!service) {

          showError(
            "serviceError",
            "Please select a service."
          );

          valid = false;

        }


        // DATE

        if (!date) {

          showError(
            "dateError",
            "Please select an appointment date."
          );

          valid = false;

        }


        // TIME

        if (!time) {

          showError(
            "timeError",
            "Please select an appointment time."
          );

          valid = false;

        }


        if (!valid) {

          showToast(
            "Please correct the highlighted fields."
          );

          return;

        }


        // ==================================================
        // SAVE BOOKING LOCALLY
        // ==================================================

        const bookings =
          JSON.parse(
            localStorage.getItem(
              "mericalBookings"
            ) || "[]"
          );


        const booking = {

          id:
            "MB-" +
            Date.now()
              .toString()
              .slice(-6),

          name:name,

          phone:phone,

          email:email,

          service:service,

          date:date,

          time:time,

          message:message,

          createdAt:
            new Date().toISOString()

        };


        bookings.push(booking);


        localStorage.setItem(
          "mericalBookings",
          JSON.stringify(bookings)
        );


        // ==================================================
        // SHOW SUCCESS
        // ==================================================

        showBookingSuccess(booking);

      }
    );

  }


  // ======================================================
  // 18. SHOW BOOKING SUCCESS
  // ======================================================

  function showBookingSuccess(booking) {

    const successName =
      document.getElementById("successName");

    const successService =
      document.getElementById("successService");

    const successDate =
      document.getElementById("successDate");

    const successTime =
      document.getElementById("successTime");

    const successPhone =
      document.getElementById("successPhone");

    if (successName) {
      successName.textContent =
        booking.name;
    }

    if (successService) {
      successService.textContent =
        booking.service;
    }

    if (successDate) {

      const date =
        new Date(
          booking.date + "T00:00:00"
        );

      successDate.textContent =
        date.toLocaleDateString(
          "en-PK",
          {
            weekday:"long",
            day:"numeric",
            month:"long",
            year:"numeric"
          }
        );

    }

    if (successTime) {
      successTime.textContent =
        booking.time;
    }

    if (successPhone) {
      successPhone.textContent =
        booking.phone;
    }


    // ==================================================
    // WHATSAPP MESSAGE
    // ==================================================

    const whatsappButton =
      document.getElementById(
        "successWhatsApp"
      );


    if (whatsappButton) {

      const date =
        new Date(
          booking.date + "T00:00:00"
        );


      const formattedDate =
        date.toLocaleDateString(
          "en-PK",
          {
            weekday:"long",
            day:"numeric",
            month:"long",
            year:"numeric"
          }
        );


      const whatsappMessage =
        `Hello Merical Beauty Salon,%0A%0A` +
        `I would like to confirm my appointment.%0A%0A` +
        `Name: ${booking.name}%0A` +
        `Phone: ${booking.phone}%0A` +
        `Service: ${booking.service}%0A` +
        `Date: ${formattedDate}%0A` +
        `Time: ${booking.time}%0A` +
        `${booking.email ? `Email: ${booking.email}%0A` : ""}` +
        `${booking.message ? `Message: ${booking.message}%0A` : ""}`;


      whatsappButton.href =
        `https://api.whatsapp.com/send?phone=923242081044&text=${whatsappMessage}`;

    }


    bookingForm.hidden = true;

    if (bookingSuccess) {
      bookingSuccess.hidden = false;
    }


    showToast(
      "Appointment request saved successfully!"
    );


    setTimeout(() => {

      bookingSuccess?.scrollIntoView({
        behavior:"smooth",
        block:"center"
      });

    },300);

  }


  // ======================================================
  // 19. NEW BOOKING
  // ======================================================

  const newBooking =
    document.getElementById("newBooking");


  if (newBooking) {

    newBooking.addEventListener("click", () => {

      bookingForm.reset();

      bookingSuccess.hidden = true;

      bookingForm.hidden = false;

      clearErrors();

      updateBookingSummary();

      window.scrollTo({
        top:
          bookingForm.getBoundingClientRect().top +
          window.scrollY -
          100,
        behavior:"smooth"
      });

    });

  }


  // ======================================================
  // 20. VALIDATION HELPERS
  // ======================================================

  function showError(
    elementId,
    message
  ) {

    const element =
      document.getElementById(elementId);

    if (element) {
      element.textContent = message;
    }

  }


  function clearErrors() {

    document
      .querySelectorAll(".field-error")
      .forEach(element => {

        element.textContent = "";

      });

  }


  // ======================================================
  // 21. YEAR
  // ======================================================

  const year =
    document.getElementById("year");

  if (year) {

    year.textContent =
      new Date().getFullYear();

  }


  // ======================================================
  // 22. IMAGE ERROR HANDLING
  // ======================================================

  document
    .querySelectorAll("img")
    .forEach(img => {

      img.addEventListener(
        "error",
        () => {

          img.style.background =
            "linear-gradient(135deg,#ffd5de,#fff5f6)";

        }
      );

    });


  // ======================================================
  // 23. INITIAL SUMMARY
  // ======================================================

  updateBookingSummary();


  console.log(
    "✨ Merical Beauty Salon loaded successfully."
  );

});