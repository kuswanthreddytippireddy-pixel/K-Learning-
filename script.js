// Wait until DOM loads
document.addEventListener("DOMContentLoaded", () => {
  
  // 1. Smooth Scroll for nav links
  const navLinks = document.querySelectorAll(".nav-link");
  navLinks.forEach(link => {
    link.addEventListener("click", e => {
      e.preventDefault();
      const targetId = link.getAttribute("href").replace("#", "");
      if (targetId) {
        document.getElementById(targetId)?.scrollIntoView({
          behavior: "smooth"
        });
      }
    });
  });

  // 2. Newsletter Subscription
  const newsletterForm = document.querySelector(".newsletter");
  if (newsletterForm) {
    newsletterForm.addEventListener("submit", e => {
      e.preventDefault();
      alert("🎉 Thanks for subscribing! You'll get the latest updates soon.");
      newsletterForm.reset();
    });
  }

  // 3. Enroll Popup Submission
  const enrollPopup = document.querySelector(".popup");
  const enrollBtn = enrollPopup?.querySelector(".btn");

  if (enrollBtn) {
    enrollBtn.addEventListener("click", () => {
      alert("✅ Enrollment submitted successfully! We’ll contact you shortly.");
    });
  }

  // 4. Back to Top Button
  const backToTop = document.querySelector(".back-to-top");
  if (backToTop) {
    backToTop.addEventListener("click", e => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });

      
    });
  }

});
