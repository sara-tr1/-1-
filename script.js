// الوصول لعناصر الصفحة وقراءة المعلمات من الرابط.
const $ = id => document.getElementById(id);
const params = new URLSearchParams(location.search);

// البحث والتصفية في جدول الكليات.
if ($("search")) {
  const rows = document.querySelectorAll("tbody tr");
  function filter() {
    let count = 0;
    rows.forEach(row => {
      const match = ($("category").value === "all" ||
        row.dataset.category === $("category").value) &&
        row.textContent.includes($("search").value.trim());
      row.hidden = !match;
      if (match) count++;
    });
    $("count").textContent = "عدد الكليات: " + count;
    $("empty").hidden = count !== 0;
  }
  $("search").addEventListener("input", filter);
  $("category").addEventListener("change", filter);
  filter();
}
// تعبئة موضوع الاستفسار والتحقق من الحقول.
if ($("contactForm")) {
  const colleges = {dentistry:"طب الأسنان",pharmacy:"الصيدلة",health:"التقنيات الصحية والطبية",nursing:"التمريض",science:"العلوم",engineering:"التقنيات الهندسية",law:"القانون",business:"الإدارة والاقتصاد",education:"التربية",sports:"التربية البدنية وعلوم الرياضة",arts:"الفنون الجميلة"};
  const college = params.get("college");
  if (Object.hasOwn(colleges, college))
    $("subject").value = "استفسار عن كلية " + colleges[college];
  $("message").addEventListener("input", () => {
    $("counter").textContent = $("message").value.length + " / 500 حرف";
  });
  $("contactForm").addEventListener("input", () => { $("result").hidden = true; });
  $("contactForm").addEventListener("submit", event => {
    event.preventDefault();
    $("result").textContent = "تم التحقق من الاستفسار التجريبي بنجاح. لم تُرسل البيانات.";
    $("result").hidden = false;
  });
}
