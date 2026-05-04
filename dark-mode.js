$("#darkModeBtn").click(function() {
    $("body").toggleClass("dark-mode");

    const isDark = $("body").hasClass("dark-mode");
    $("#darkModeBtn").text(isDark ? "☀️" : "🌗");
});