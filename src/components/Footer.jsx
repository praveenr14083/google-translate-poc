export default function Footer() {
  const handleLanguageChange = (lang) => {
    const select = document.querySelector(".goog-te-combo");

    if (select) {
      select.value = lang;
      select.dispatchEvent(new Event("change"));

      // Give Google Translate a moment to process, then reload
      setTimeout(() => {
        window.location.reload();
      }, 500);
    } else {
      alert("Translation element not loaded yet.");
    }
  };

  return (
    <footer className="bg-gray-900 text-gray-300 py-6 text-center mt-10">
      <p className="mb-4">© 2025 Praveen. All Rights Reserved.</p>

      <div className="flex justify-center gap-4">
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            handleLanguageChange("en");
          }}
          className="hover:text-white"
        >
          English
        </a>
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            handleLanguageChange("ta");
          }}
          className="hover:text-white"
        >
          தமிழ்
        </a>
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            handleLanguageChange("hi");
          }}
          className="hover:text-white"
        >
          हिंदी
        </a>
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            handleLanguageChange("ml");
          }}
          className="hover:text-white"
        >
          മലയാളം
        </a>
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            handleLanguageChange("te");
          }}
          className="hover:text-white"
        >
          తెలుగు
        </a>
      </div>
    </footer>
  );
}
